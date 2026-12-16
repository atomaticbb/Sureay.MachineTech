import { submissionSource } from "./submission-source.mjs";
import { adminRouter } from "./admin.mjs";
import { handleCatalogDownload } from "./catalog.mjs";
import { continueDeliveries } from "./delivery.mjs";
import { inquiryMailSettings, inquirySubmitterAllowed, isMailbox } from "./mail-settings.mjs";
import {
  appendRedirectQuery,
  getCategoryRedirect,
  isRetiredProductPath,
} from "../../shared/catalog-routing.ts";

const MAX_FILE_BYTES = 15 * 1024 * 1024;
const MAX_FORM_BYTES = MAX_FILE_BYTES + 64 * 1024;
const MAX_JSON_BYTES = 50 * 1024;
const FIELD_LIMITS = {
  name: 50, firstName: 50, lastName: 50, email: 254, phone: 100,
  company: 100, message: 1000, inquiryType: 200, productName: 200,
};
// Each encoded D1 value fits below the per-row limit. A multiple of three
// lets the individual base64 strings be joined into one mail attachment.
const CHUNK_BYTES = 384 * 1024;

class FormError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

function errorResponse(message, status) {
  return Response.json({ success: false, message }, { status });
}

async function readForm(request) {
  const contentType = request.headers.get("Content-Type") || "";
  const type = contentType.split(";", 1)[0].trim().toLowerCase();
  const isJson = type === "application/json";
  if (!isJson && type !== "multipart/form-data") {
    throw new FormError("Submit multipart form data or a JSON object.", 415);
  }
  const maxBytes = isJson ? MAX_JSON_BYTES : MAX_FORM_BYTES;
  if (Number(request.headers.get("Content-Length")) > maxBytes) {
    throw new FormError("Request exceeds the upload limit.", 413);
  }
  if (!request.body) throw new FormError("Missing form data.");
  let size = 0;
  const limited = request.body.pipeThrough(new TransformStream({
    transform(chunk, controller) {
      size += chunk.byteLength;
      if (size > maxBytes) throw new Error("Form too large");
      controller.enqueue(chunk);
    },
  }));
  const body = new Response(limited, { headers: { "Content-Type": contentType } });
  let data;
  try {
    if (!isJson) return await body.formData();
    data = await body.json();
  } catch {
    if (size > maxBytes) throw new FormError("Request exceeds the upload limit.", 413);
    throw new FormError(isJson ? "Invalid JSON." : "Invalid multipart form.");
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new FormError("Submit a JSON object.");
  if (Object.hasOwn(data, "attachment")) throw new FormError("Use multipart form data for an attachment.");
  const form = new FormData();
  for (const name of Object.keys(FIELD_LIMITS)) {
    if (!Object.hasOwn(data, name)) continue;
    if (typeof data[name] !== "string") throw new FormError(`Invalid ${name}.`);
    form.set(name, data[name]);
  }
  for (const name of ["sourceEntry", "sourcePath"]) {
    if (typeof data[name] === "string") form.set(name, data[name]);
  }
  return form;
}

function contactFields(form) {
  const fields = {};
  for (const [name, max] of Object.entries(FIELD_LIMITS)) {
    const [value = "", ...extra] = form.getAll(name);
    if (extra.length || typeof value !== "string" || value.trim().length > max) {
      throw new FormError(`Invalid ${name}.`);
    }
    fields[name] = value.trim();
  }
  if (!isMailbox(fields.email) || !fields.message) {
    throw new FormError("Enter a valid email address and message.");
  }
  if (form.has("firstName") || form.has("lastName")) {
    if (!fields.firstName || !fields.lastName) throw new FormError("Enter both names.");
    fields.name = `${fields.firstName} ${fields.lastName}`;
  }
  return fields;
}

function checkFileType(name, bytes) {
  const ext = name.split(".").pop().toLowerCase();
  const header = String.fromCharCode(...bytes.subarray(0, 16));
  const matches = {
    pdf: header.startsWith("%PDF-"),
    dwg: /^AC10\d{2}/.test(header),
    jpg: header.startsWith("\xff\xd8\xff"),
    jpeg: header.startsWith("\xff\xd8\xff"),
    png: header.startsWith("\x89PNG\r\n\x1a\n"),
    gif: /^GIF8[79]a/.test(header),
    webp: header.startsWith("RIFF") && header.slice(8, 12) === "WEBP",
  };
  if (Object.hasOwn(matches, ext) && matches[ext]) return;
  if (["dxf", "stp", "step"].includes(ext)) {
    if (ext === "dxf" && header.startsWith("AutoCAD Binary D")) return;
    const sample = bytes.subarray(0, 4096);
    if (!sample.includes(0) && !Object.values(matches).some(Boolean) &&
        !header.startsWith("MZ") && !header.startsWith("PK") && !header.startsWith("\x7fELF")) return;
  }
  throw new FormError("Unsupported file or mismatched file extension.");
}

async function sha256(bytes) {
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(hash, byte => byte.toString(16).padStart(2, "0")).join("");
}

function encodeChunk(bytes) {
  if (typeof bytes.toBase64 === "function") return bytes.toBase64();
  let binary = "";
  for (let i = 0; i < bytes.length; i += 8192) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return btoa(binary);
}

async function attachment(form) {
  const [file, ...extra] = form.getAll("attachment");
  if (extra.length) throw new FormError("Submit one attachment.");
  if (!file) return null;
  if (typeof file === "string" || !file.size) throw new FormError("Invalid attachment.");
  if (file.size > MAX_FILE_BYTES) throw new FormError("Attachment exceeds 15 MiB.", 413);
  const name = file.name.split(/[\\/]/).pop();
  // eslint-disable-next-line no-control-regex -- Reject control characters in uploaded filenames.
  if (!name || name.length > 255 || /[\u0000-\u001f\u007f]/.test(name)) {
    throw new FormError("Invalid filename.");
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  checkFileType(name, bytes);
  const chunks = [];
  for (let i = 0; i < bytes.length; i += CHUNK_BYTES) {
    chunks.push(encodeChunk(bytes.subarray(i, i + CHUNK_BYTES)));
  }
  return { name, size: bytes.length, hash: await sha256(bytes), chunks };
}

async function storeInquiry(db, key, fields, file, metadata) {
  const id = crypto.randomUUID();
  const fingerprint = await sha256(new TextEncoder().encode(JSON.stringify([
    fields, file?.name ?? null, file?.hash ?? null,
  ])));
  // Keep the fingerprint stable for retries from earlier browser versions.
  // Pin the template and sanitized attribution at first save, not on retry.
  const savedFields = metadata ? { ...fields, ...metadata } : fields;
  const batch = [db.prepare(
    "INSERT INTO staging_inquiries (id,submission_key,fingerprint,fields_json,attachment_name,attachment_bytes,attachment_sha256) VALUES (?,?,?,?,?,?,?)"
  ).bind(id, key, fingerprint, JSON.stringify(savedFields), file?.name ?? null, file?.size ?? null, file?.hash ?? null)];
  for (const [seq, chunk] of (file?.chunks ?? []).entries()) {
    batch.push(db.prepare("INSERT INTO staging_attachment_chunks (inquiry_id,seq,body_base64) VALUES (?,?,?)")
      .bind(id, seq, chunk));
  }
  batch.push(db.prepare("INSERT INTO staging_deliveries (inquiry_id,kind) VALUES (?,'sales'),(?,'receipt')").bind(id, id));
  try {
    await db.batch(batch);
    return { id, created: true };
  } catch (cause) {
    const existing = await db.prepare("SELECT id,fingerprint FROM staging_inquiries WHERE submission_key=?").bind(key).first();
    if (!existing) throw cause;
    if (existing.fingerprint !== fingerprint) throw new FormError("Submission key already used for different content.", 409);
    return { id: existing.id, created: false };
  }
}

async function contact(request, env, ctx) {
  const settings = inquiryMailSettings(env);
  if (!env.INQUIRY_DB || !env.INQUIRY_RATE_LIMIT || !settings) {
    return errorResponse("Inquiry configuration is incomplete.", 503);
  }
  if (request.headers.has("Origin") && request.headers.get("Origin") !== new URL(request.url).origin) {
    return errorResponse("Invalid submission origin.", 403);
  }
  const result = await env.INQUIRY_RATE_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") || "unknown" });
  if (!result.success) return errorResponse("Too many submissions. Please try again later.", 429);
  const key = request.headers.get("Idempotency-Key") ?? crypto.randomUUID();
  if (!/^[a-zA-Z0-9._-]{1,128}$/.test(key)) throw new FormError("Invalid submission key.");
  const form = await readForm(request);
  const fields = contactFields(form);
  if (!inquirySubmitterAllowed(settings, fields.email)) {
    return errorResponse("Use the configured test email address.", 403);
  }
  const file = await attachment(form);
  const metadata = settings.production ? {
    mailVersion: 2,
    ...submissionSource(request, form.get("sourcePath"), form.get("sourceEntry")),
  } : null;
  const { id, created } = await storeInquiry(env.INQUIRY_DB, key, fields, file, metadata);
  // A completed D1 batch owns the inquiry, attachment and independent mail jobs.
  // An existing idempotency key can return acceptance that was already persisted.
  const emailSent = !created && await env.INQUIRY_DB.prepare(
    "SELECT state FROM staging_deliveries WHERE inquiry_id=? AND kind='sales'"
  ).bind(id).first("state") === "accepted";
  ctx.waitUntil(continueDeliveries(env, id, created ? file : undefined));
  return Response.json({
    success: true,
    message: emailSent ? "Inquiry saved and sales notification accepted." : "Inquiry saved. Sales notification is pending.",
    data: { contactId: id, emailSent, deliveryStatus: emailSent ? "accepted" : "queued" },
  }, { status: created ? 201 : 200 });
}

export async function handleInquiryRequest(request, env, ctx) {
  let response;
  try {
    response = request.method === "POST"
      ? await contact(request, env, ctx)
      : errorResponse("Use POST.", 405);
  } catch (error) {
    response = error instanceof FormError
      ? errorResponse(error.message, error.status)
      : errorResponse("Inquiry service temporarily unavailable.", 503);
  }
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export async function publicPage(request, assets) {
  if (!assets) return errorResponse("Website assets are not available yet.", 503);
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";
  const lang = pathname.match(/^\/(en|es|fr|ru|vi|ar|pt|tr)(?=\/)/)?.[1];
  const canonical = lang ? pathname.slice(lang.length + 1) : pathname;
  const prefix = lang && lang !== "en" ? `/${lang}` : "";
  let destination = getCategoryRedirect(pathname);
  if (/^\/products\/wood-chipper-blades-(?:industrial|standard)$/.test(canonical)) {
    destination = prefix + "/products/wood-chipper-blades";
  } else if (/^\/products\/(?:factory-direct-shredder-blades|shredder-blades-direct)$/.test(canonical)) {
    destination = prefix + "/categories/shredder-blades";
  }
  if (destination) {
    return new Response(null, {
      status: 301,
      headers: { Location: appendRedirectQuery(destination, url.search) },
    });
  }

  const gone = isRetiredProductPath(pathname) ||
    /^\/(?:categories\/(?:battery-precision|metal-processing|cold-saw-blades)|products\/metal-cold-saw-blades)$/.test(canonical) ||
    (prefix && /^\/(?:news(?:\/.*)?|privacy-policy|terms)$/.test(canonical));
  if (!gone) {
    // The authenticated SPA has no prerendered files for these two entry points.
    url.pathname = pathname === "/admin" || pathname === "/admin/login" ? "/" : pathname;
    const asset = await assets.fetch(new Request(url, request));
    if (asset.status !== 404 || /\/[^/]+\.[^/]+$/.test(pathname)) return asset;
  }
  url.pathname = "/404";
  const page = await assets.fetch(new Request(url, request));
  return new Response(request.method === "HEAD" ? null : page.body, {
    status: gone ? 410 : 404,
    headers: page.headers,
  });
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    let response;
    try {
      if (pathname === "/api/contact") {
        response = await handleInquiryRequest(request, env, ctx);
      } else if (pathname === "/api/catalog-download") {
        response = await handleCatalogDownload(request, env, ctx);
      } else if (pathname.startsWith("/api/admin/") || pathname.startsWith("/api/auth/")) {
        response = await adminRouter(request, env);
      } else if (pathname === "/api/region" && request.method === "GET") {
        response = Response.json({ requiresConsent: true });
      } else if (pathname === "/robots.txt") {
        response = new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
      } else if (pathname === "/api" || pathname.startsWith("/api/")) {
        response = errorResponse("Unknown staging endpoint.", 404);
      } else {
        response = await publicPage(request, env.ASSETS);
      }
    } catch (error) {
      response = error instanceof FormError ? errorResponse(error.message, error.status) : errorResponse("Staging service temporarily unavailable.", 503);
    }
    const result = new Response(response.body, response);
    result.headers.set("X-Robots-Tag", "noindex, nofollow");
    if (pathname.startsWith("/api/")) result.headers.set("Cache-Control", "no-store");
    return result;
  },
};
