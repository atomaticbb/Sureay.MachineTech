import { inquiryV2 } from "./mail-v2.mjs";
import { inquiryMailSettings, inquirySubmitterAllowed, isSender } from "./mail-settings.mjs";

const MAX_FILE_BYTES = 15 * 1024 * 1024;
const LEASE_SECONDS = 300;
// Resend expires keys after 24 hours. Leave a margin for clock skew and transport.
const SAFE_REPLAY_SECONDS = 23 * 3600;

function outcome(status, message, http = 200) {
  return { status, message, http };
}

function eligibility(row) {
  if (row.state === "accepted") return outcome("accepted", "The provider already accepted this message.");
  if (row.state === "sending" && row.attempted_at > row.now - LEASE_SECONDS) {
    return outcome("in_progress", "A delivery attempt is in progress.", 202);
  }
  if (row.first_attempt_at !== null && row.first_attempt_at <= row.now - SAFE_REPLAY_SECONDS) {
    return outcome("needs_review", "The provider may already have accepted this message. Check its delivery log before sending again.", 409);
  }
}

function deliverySettings(env, fields) {
  if (!env.RESEND_API_KEY || !isSender(env.INQUIRY_FROM)) return null;
  const settings = inquiryMailSettings(env);
  return inquirySubmitterAllowed(settings, fields.email) ? settings : null;
}

export function deliveryNeedsReview(row) {
  return eligibility(row)?.status === "needs_review";
}

export function canRetryDelivery(row, env, attachmentRecoverable) {
  return Boolean(row && !eligibility(row) && deliverySettings(env, JSON.parse(row.fields_json)) &&
    (row.kind !== "sales" || !row.attachment_name || attachmentRecoverable));
}

class AttachmentError extends Error {}

function decode(base64) {
  if (typeof Uint8Array.fromBase64 === "function") return Uint8Array.fromBase64(base64);
  return Uint8Array.from(atob(base64), c => c.charCodeAt(0));
}

function encode(bytes) {
  if (typeof bytes.toBase64 === "function") return bytes.toBase64();
  // Keep base64 block boundaries divisible by three.
  const pieces = [];
  for (let i = 0; i < bytes.length; i += 12288) {
    pieces.push(btoa(String.fromCharCode(...bytes.subarray(i, i + 12288))));
  }
  return pieces.join("");
}

async function restoreAttachment(db, inquiry, keep = "bytes") {
  const { id, attachment_name: name, attachment_bytes: size, attachment_sha256: hash } = inquiry;
  if (!name) return null;
  if (!Number.isInteger(size) || size <= 0 || size > MAX_FILE_BYTES || !/^[0-9a-f]{64}$/.test(hash)) {
    throw new AttachmentError("The saved attachment is unavailable or incomplete.");
  }
  const bytes = new Uint8Array(size);
  let seq = 0;
  let offset = 0;
  // Small pages keep each D1 response bounded, including when the file is 15 MiB.
  for (;;) {
    const { results } = await db.prepare(
      "SELECT seq,body_base64 FROM staging_attachment_chunks WHERE inquiry_id=? AND seq>=? ORDER BY seq LIMIT 2"
    ).bind(id, seq).all();
    for (const part of results) {
      if (part.seq !== seq++) throw new AttachmentError("A saved attachment chunk is missing.");
      let chunk;
      try { chunk = decode(part.body_base64); }
      catch { throw new AttachmentError("A saved attachment chunk is unreadable."); }
      if (!chunk.length || offset + chunk.length > size) throw new AttachmentError("Saved attachment length mismatch.");
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    if (results.length < 2) break;
  }
  if (offset !== size) throw new AttachmentError("Saved attachment length mismatch.");
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  const actual = Array.from(digest, b => b.toString(16).padStart(2, "0")).join("");
  if (actual !== hash) throw new AttachmentError("Saved attachment checksum mismatch.");
  return keep === "bytes" ? bytes : { filename: name, content: encode(bytes) };
}

// Caller must enforce administrator access before serving this response.
export async function downloadAttachment(env, id) {
  const row = await env.INQUIRY_DB.prepare(
    "SELECT id,attachment_name,attachment_bytes,attachment_sha256 FROM staging_inquiries WHERE id=?"
  ).bind(id).first();
  if (!row?.attachment_name) return Response.json({ success: false, message: "No saved attachment." }, { status: 404 });
  try {
    const body = await restoreAttachment(env.INQUIRY_DB, row);
    // eslint-disable-next-line no-control-regex -- Strip control characters from download filenames.
    const filename = row.attachment_name.replace(/[\\/\u0000-\u001f\u007f]/g, "_");
    const encoded = encodeURIComponent(filename).replace(/['()*]/g, c => "%" + c.charCodeAt(0).toString(16));
    return new Response(body, { headers: {
      "Cache-Control": "no-store",
      "Content-Disposition": `attachment; filename="attachment"; filename*=UTF-8''${encoded}`,
      "Content-Type": "application/octet-stream", "Content-Length": String(body.length),
      "X-Content-Type-Options": "nosniff",
    } });
  } catch (error) {
    if (!(error instanceof AttachmentError)) throw error;
    return Response.json({ success: false, message: error.message }, { status: 409 });
  }
}

const deliveryQuery = `SELECT d.kind,d.state,d.attempted_at,d.first_attempt_at,unixepoch() AS now,
  i.id,i.fields_json,i.attachment_name,i.attachment_bytes,i.attachment_sha256
  FROM staging_deliveries d JOIN staging_inquiries i ON i.id=d.inquiry_id
  WHERE d.inquiry_id=? AND d.kind=?`;

function inquiryMessage(from, settings, kind, id, fields, fileName) {
  const sales = kind === "sales";
  if (!settings.production) {
    // Preserve the payload associated with existing staging idempotency keys.
    return {
      from,
      to: settings.recipients,
      subject: `[Sureay staging] ${sales ? "New inquiry" : "Inquiry received"} ${id}`,
      text: sales
        ? Object.entries(fields).filter(([, value]) => value).map(([key, value]) => `${key}: ${value}`).join("\n")
        : `We received your test inquiry. Reference: ${id}`,
    };
  }
  if (fields.mailVersion === 2) {
    return {
      from,
      to: sales ? settings.recipients : [fields.email],
      reply_to: sales ? fields.email : settings.replyTo,
      ...inquiryV2(kind, id, fields, fileName, settings.replyTo),
    };
  }
  // Already queued messages must replay their exact pre-upgrade payload.
  if (!sales) {
    return {
      from,
      to: [fields.email],
      reply_to: settings.replyTo,
      subject: `Sureay Machinery received your inquiry · ${id}`,
      text: `Thank you for contacting Sureay Machinery. We received your inquiry and will review your requirements.\n\nReference: ${id}\n\nYou can reply to this email to share more details with our sales team.`,
    };
  }
  const details = [
    ["Reference", id], ["Name", fields.name], ["Email", fields.email],
    ["Company", fields.company], ["Phone", fields.phone], ["Inquiry type", fields.inquiryType],
    ["Product", fields.productName],
  ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  return {
    from,
    to: settings.recipients,
    reply_to: fields.email,
    subject: `New website inquiry · Sureay Machinery · ${id}`,
    text: [...details, "", "Customer message", fields.message].join("\n"),
  };
}

async function sendDelivery(env, id, kind, justSavedFile) {
  if (kind !== "sales" && kind !== "receipt") return outcome("unavailable", "Unknown delivery channel.", 400);
  const db = env.INQUIRY_DB;
  const find = () => db.prepare(deliveryQuery).bind(id, kind).first();
  const row = await find();
  if (!row) return outcome("unavailable", "No delivery record for this inquiry and channel.", 404);
  const skip = eligibility(row);
  if (skip) return skip;
  const fields = JSON.parse(row.fields_json);
  const settings = deliverySettings(env, fields);
  if (!settings) {
    return outcome("unavailable", "The mail settings or recipient do not allow delivery.", 503);
  }
  const message = inquiryMessage(env.INQUIRY_FROM, settings, kind, id, fields, row.attachment_name);
  if (kind === "sales" && row.attachment_name) {
    try {
      const attachment = justSavedFile?.hash === row.attachment_sha256
        ? { filename: row.attachment_name, content: justSavedFile.chunks.join("") }
        : await restoreAttachment(db, row, "mail");
      message.attachments = [attachment];
    } catch (error) {
      if (!(error instanceof AttachmentError)) throw error;
      return outcome("unavailable", error.message, 409);
    }
  }

  // The compare-and-swap protects against concurrent handlers. A distinct lease
  // value also fences late completions after a crashed worker's lease expires.
  const claim = await db.prepare(`UPDATE staging_deliveries
    SET state='sending',first_attempt_at=coalesce(first_attempt_at,unixepoch()),
        attempted_at=max(unixepoch(),coalesce(attempted_at,0)+1)
    WHERE inquiry_id=? AND kind=? AND state=? AND attempted_at IS ? AND first_attempt_at IS ?
      AND (first_attempt_at IS NULL OR first_attempt_at>unixepoch()-?)
    RETURNING attempted_at`).bind(id, kind, row.state, row.attempted_at, row.first_attempt_at, SAFE_REPLAY_SECONDS).first();
  if (!claim) {
    const current = await find();
    return current && eligibility(current) || outcome("in_progress", "Another request handled this delivery attempt.", 202);
  }

  let acceptedId = null;
  let definitelyRejected = false;
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST", redirect: "manual", signal: AbortSignal.timeout(15000),
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": `${id}/${kind}` },
      body: JSON.stringify(message),
    });
    if (result.ok) {
      const provider = await result.json();
      if (typeof provider.id === "string" && provider.id) acceptedId = provider.id;
    } else {
      definitelyRejected = [400, 401, 403, 413, 422, 429].includes(result.status);
    }
  } catch {
    // A timeout may occur after provider acceptance. Retain the first-attempt window.
  }
  // A rejection cannot clear uncertainty inherited from an earlier lost acknowledgement.
  const resetWindow = !acceptedId && definitelyRejected && row.first_attempt_at === null;
  const updated = await db.prepare(`UPDATE staging_deliveries
    SET state=?,provider_id=?,first_attempt_at=CASE WHEN ? THEN NULL ELSE first_attempt_at END
    WHERE inquiry_id=? AND kind=? AND state='sending' AND attempted_at=?`)
    .bind(acceptedId ? "accepted" : "failed", acceptedId, resetWindow ? 1 : 0, id, kind, claim.attempted_at).run();
  if (!updated.meta.changes) return outcome("in_progress", "A newer attempt owns this delivery.", 202);
  return acceptedId
    ? outcome("accepted", "The mail provider accepted the message.")
    : outcome("failed", "The inquiry is saved. Mail delivery has not been confirmed.", 502);
}

// Caller must authenticate the administrator and authorize this mutation.
export async function retryDelivery(env, id, kind) {
  const { status, message, http } = await sendDelivery(env, id, kind);
  return Response.json({ success: status === "accepted", kind, status, message }, { status: http });
}

export async function continueDeliveries(env, id, justSavedFile) {
  if (!env.RESEND_API_KEY || !env.INQUIRY_FROM) return;
  const results = await Promise.allSettled([
    sendDelivery(env, id, "sales", justSavedFile),
    sendDelivery(env, id, "receipt"),
  ]);
  for (const result of results) {
    if (result.status === "rejected") console.error("Inquiry mail attempt interrupted", id);
  }
}
