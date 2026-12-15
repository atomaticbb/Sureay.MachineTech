import { catalogNotice } from "./mail-v2.mjs";
import { submissionSource } from "./submission-source.mjs";
import { CatalogDownloadSchema } from "../../shared/validators/catalogDownload.ts";
import { inquiryMailSettings, inquirySubmitterAllowed, isSender } from "./mail-settings.mjs";

const MAX_JSON_BYTES = 50 * 1024;

function failure(status, message) {
  return Response.json({ success: false, message }, { status });
}

async function notifySales(env, id, email, productId, sourcePath) {
  const settings = inquiryMailSettings(env);
  if (!env.RESEND_API_KEY || !isSender(env.INQUIRY_FROM) || !inquirySubmitterAllowed(settings, email)) return;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `catalog-download/${id}`,
    },
    body: JSON.stringify({
      from: env.INQUIRY_FROM,
      to: settings.recipients,
      ...(settings.production ? {
        reply_to: email,
        ...catalogNotice(email, sourcePath, productId),
      } : {
        subject: "[Sureay staging] Catalog download",
        text: `Catalog download lead\nEmail: ${email}${productId ? `\nProduct: /products/${productId}` : ""}`,
      }),
    }),
  });
  if (!response.ok) throw new Error(`Catalog notification returned ${response.status}.`);
}

export async function handleCatalogDownload(request, env, ctx) {
  if (request.method !== "POST") {
    return Response.json({ success: false, message: "Use POST." }, {
      status: 405, headers: { Allow: "POST" },
    });
  }
  if (request.headers.has("Origin") && request.headers.get("Origin") !== new URL(request.url).origin) {
    return failure(403, "Invalid submission origin.");
  }
  if (!env.INQUIRY_DB) return failure(503, "Catalog registration is unavailable.");
  const ip = (request.headers.get("CF-Connecting-IP") || "unknown").replace(/^::ffff:/, "");
  const db = env.INQUIRY_DB;
  // Expiry and increment are one atomic operation across Worker instances.
  const [, claim] = await db.batch([
    db.prepare("DELETE FROM staging_catalog_rate_limits WHERE reset_at <= unixepoch()"),
    db.prepare(`INSERT INTO staging_catalog_rate_limits (ip_address, attempts, reset_at)
      VALUES (?, 1, unixepoch() + 900)
      ON CONFLICT(ip_address) DO UPDATE SET attempts = attempts + 1 WHERE attempts < 10`).bind(ip),
  ]);
  if (!claim.meta.changes) return failure(429, "Too many requests.");

  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return failure(415, "Submit a JSON object.");
  }
  if (Number(request.headers.get("Content-Length")) > MAX_JSON_BYTES) return failure(413, "Request is too large.");
  let size = 0;
  let body;
  try {
    const limited = request.body?.pipeThrough(new TransformStream({
      transform(chunk, controller) {
        size += chunk.byteLength;
        if (size > MAX_JSON_BYTES) throw new Error("Body exceeds limit.");
        controller.enqueue(chunk);
      },
    }));
    body = await new Response(limited).json();
  } catch {
    return size > MAX_JSON_BYTES ? failure(413, "Request is too large.") : failure(400, "Invalid JSON.");
  }
  const result = CatalogDownloadSchema.safeParse(body);
  if (!result.success) {
    const errors = result.error.issues.map(issue => ({ field: issue.path.join("."), message: issue.message }));
    return Response.json({ success: false, message: "Validation failed", errors }, { status: 400 });
  }
  const { email, productId } = result.data;
  const id = crypto.randomUUID();
  await db.prepare("INSERT INTO staging_catalog_downloads (id,email,product_id,ip_address) VALUES (?,?,?,?)")
    .bind(id, email, productId ?? null, ip).run();
  const { sourcePath } = submissionSource(request, body.sourcePath);
  ctx.waitUntil(notifySales(env, id, email, productId, sourcePath).catch(() => {
    console.warn("Catalog download notification could not be delivered.");
  }));
  return Response.json({ success: true });
}
