import { compare as compareBcrypt } from "bcryptjs";
import {
  canRetryDelivery,
  deliveryNeedsReview,
  downloadAttachment,
  retryDelivery,
} from "./delivery.mjs";

const sessionCookie = "__Host-sureay_staging_admin";
const sessionSeconds = 8 * 60 * 60;
const loginWindow = 15 * 60;
const bcryptHash = /^\$2[aby]\$(?:0[4-9]|[12]\d|3[01])\$[./A-Za-z0-9]{53}$/;
const pbkdf2Hash = /^pbkdf2-sha256\$100000\$([a-f0-9]{32})\$([a-f0-9]{64})$/;
const encoder = new TextEncoder();

function adminError(message, status, allow) {
  const headers = { "Cache-Control": "no-store" };
  if (allow) headers.Allow = allow;
  return Response.json({ success: false, message }, { status, headers });
}

function crossOriginWrite(request) {
  if (["GET", "HEAD", "OPTIONS"].includes(request.method)) return false;
  const origin = request.headers.get("Origin");
  return (
    (origin !== null && origin !== new URL(request.url).origin) ||
    request.headers.get("Sec-Fetch-Site") === "cross-site"
  );
}

function configuredAccount(env) {
  if (
    !env.INQUIRY_DB ||
    typeof env.ADMIN_USERNAME !== "string" ||
    !env.ADMIN_USERNAME ||
    env.ADMIN_USERNAME.length > 256
  )
    return false;
  if (env.ADMIN_PASSWORD_HASH) {
    return (
      typeof env.ADMIN_PASSWORD_HASH === "string" &&
      (bcryptHash.test(env.ADMIN_PASSWORD_HASH) ||
        pbkdf2Hash.test(env.ADMIN_PASSWORD_HASH))
    );
  }
  return (
    typeof env.ADMIN_PASSWORD === "string" &&
    env.ADMIN_PASSWORD.length >= 16 &&
    env.ADMIN_PASSWORD.length <= 1024
  );
}

function hex(bytes) {
  return Array.from(bytes, value => value.toString(16).padStart(2, "0")).join(
    ""
  );
}

async function digest(text) {
  return hex(
    new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(text)))
  );
}

// Sessions expire on credential rotation as well as logout and normal expiry.
function accountTag(env, token) {
  return digest(
    JSON.stringify([
      token,
      env.ADMIN_USERNAME,
      env.ADMIN_PASSWORD_HASH || env.ADMIN_PASSWORD,
    ])
  );
}

function equalBytes(actual, expected) {
  let difference = 0;
  for (let i = 0; i < expected.length; i++)
    difference |= expected[i] ^ actual[i];
  return difference === 0;
}

async function verifyPassword(password, env) {
  const encoded = env.ADMIN_PASSWORD_HASH;
  if (!encoded) {
    const hashes = await Promise.all(
      [password, env.ADMIN_PASSWORD].map(value =>
        crypto.subtle.digest("SHA-256", encoder.encode(value))
      )
    );
    return equalBytes(new Uint8Array(hashes[0]), new Uint8Array(hashes[1]));
  }
  const parts = pbkdf2Hash.exec(encoded);
  if (!parts) return compareBcrypt(password, encoded);
  const salt = Uint8Array.from(parts[1].match(/../g), byte =>
    parseInt(byte, 16)
  );
  const expected = Uint8Array.from(parts[2].match(/../g), byte =>
    parseInt(byte, 16)
  );
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const actual = new Uint8Array(
    await crypto.subtle.deriveBits(
      { name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 },
      key,
      256
    )
  );
  return equalBytes(actual, expected);
}

function tokenFrom(request) {
  const value = (request.headers.get("Cookie") || "")
    .split(";")
    .map(part => part.trim())
    .find(part => part.startsWith(`${sessionCookie}=`))
    ?.slice(sessionCookie.length + 1);
  return value && /^[a-f0-9]{64}$/.test(value) ? value : null;
}

function cookie(token, maxAge) {
  return `${sessionCookie}=${token}; Max-Age=${maxAge}; Path=/; HttpOnly; Secure; SameSite=Strict`;
}

async function hasSession(request, env) {
  const token = tokenFrom(request);
  if (!token || !configuredAccount(env)) return false;
  const row = await env.INQUIRY_DB.prepare(
    "SELECT 1 AS valid FROM staging_admin_sessions WHERE session_hash=? AND account_tag=? AND expires_at>unixepoch()"
  )
    .bind(await digest(token), await accountTag(env, token))
    .first();
  return row !== null;
}

export async function authorizeAdmin(request, env) {
  if (crossOriginWrite(request))
    return adminError("Invalid request origin", 403);
  return (await hasSession(request, env))
    ? null
    : adminError("Unauthorized", 401);
}

async function allowLoginAttempt(request, db) {
  const ipHash = await digest(
    request.headers.get("CF-Connecting-IP") || "unknown"
  );
  const now = Math.floor(Date.now() / 1000);
  const results = await db.batch([
    db
      .prepare("DELETE FROM staging_admin_login_attempts WHERE window_end<=?")
      .bind(now),
    db
      .prepare(
        `INSERT INTO staging_admin_login_attempts (ip_hash,window_end,attempts) VALUES (?,?,1)
      ON CONFLICT(ip_hash) DO UPDATE SET attempts=attempts+1 WHERE attempts<10`
      )
      .bind(ipHash, now + loginWindow),
  ]);
  return results[1].meta.changes === 1;
}

async function login(request, env) {
  if (!configuredAccount(env))
    return adminError("Admin authentication is not configured", 503);
  if (!(await allowLoginAttempt(request, env.INQUIRY_DB)))
    return adminError("Too many attempts. Try again in 15 minutes.", 429);
  const body = await readAdminJson(request);
  if (body instanceof Response) return body;
  const { username, password } = body;
  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    !username ||
    !password ||
    username.length > 256 ||
    password.length > 1024
  )
    return adminError("Username and password required", 400);
  if (!(await verifyPassword(password, env)) || username !== env.ADMIN_USERNAME)
    return adminError("Invalid credentials", 401);

  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  await env.INQUIRY_DB.batch([
    env.INQUIRY_DB.prepare(
      "DELETE FROM staging_admin_sessions WHERE expires_at<=unixepoch()"
    ),
    env.INQUIRY_DB.prepare(
      "INSERT INTO staging_admin_sessions (session_hash,account_tag,expires_at) VALUES (?,?,unixepoch()+?)"
    ).bind(await digest(token), await accountTag(env, token), sessionSeconds),
  ]);
  return Response.json(
    { success: true },
    { headers: { "Set-Cookie": cookie(token, sessionSeconds) } }
  );
}

async function readAdminJson(request) {
  if (
    !/^application\/json(?:\s*;|$)/i.test(
      request.headers.get("Content-Type") || ""
    )
  )
    return adminError("Use JSON", 415);
  const reader = request.body?.getReader();
  if (!reader) return adminError("JSON object required", 400);
  const decoder = new TextDecoder();
  let text = "";
  let bytes = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 32768) {
        await reader.cancel();
        return adminError("Request is too large", 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    const data = JSON.parse(text + decoder.decode());
    if (data && typeof data === "object" && !Array.isArray(data)) return data;
  } catch {
    return adminError("Invalid JSON", 400);
  } finally {
    reader.releaseLock();
  }
  return adminError("JSON object required", 400);
}

export async function adminRouter(request, env) {
  const path = new URL(request.url).pathname;
  if (crossOriginWrite(request))
    return adminError("Invalid request origin", 403);
  if (path.startsWith("/api/admin/")) {
    const denied = await authorizeAdmin(request, env);
    if (denied) return denied;
    const attachment = /^\/api\/admin\/contacts\/([^/]+)\/attachment$/.exec(
      path
    );
    const retry =
      /^\/api\/admin\/contacts\/([^/]+)\/deliveries\/(sales|receipt)\/retry$/.exec(
        path
      );
    if (attachment || retry) {
      const method = attachment ? "GET" : "POST";
      if (request.method !== method) return adminError(`Use ${method}`, 405);
      let id;
      try {
        id = decodeURIComponent((attachment ?? retry)[1]);
      } catch {
        return adminError("Invalid contact ID", 400);
      }
      return attachment
        ? downloadAttachment(env, id)
        : retryDelivery(env, id, retry[2]);
    }
    return adminBusiness(request, env);
  }
  if (crossOriginWrite(request))
    return adminError("Invalid request origin", 403);
  if (path === "/api/auth/login")
    return request.method === "POST"
      ? login(request, env)
      : adminError("Use POST", 405);
  if (path === "/api/auth/me")
    return request.method === "GET"
      ? Response.json({ authenticated: await hasSession(request, env) })
      : adminError("Use GET", 405);
  if (path === "/api/auth/logout") {
    if (request.method !== "POST") return adminError("Use POST", 405);
    const token = tokenFrom(request);
    if (token && env.INQUIRY_DB)
      await env.INQUIRY_DB.prepare(
        "DELETE FROM staging_admin_sessions WHERE session_hash=?"
      )
        .bind(await digest(token))
        .run();
    return Response.json(
      { success: true },
      { headers: { "Set-Cookie": cookie("", 0) } }
    );
  }
  return adminError("Unknown admin endpoint", 404);
}

const contactStatuses = ["pending", "replied", "closed"];
const followupTypes = ["Email", "Call", "Internal"];
const contactTables = `FROM staging_inquiries AS i
  LEFT JOIN staging_admin_inquiry_state AS s ON s.inquiry_id = i.id`;
// Check that the persisted chunks cover every sequence position and expected byte.
// The download and retry paths additionally verify the SHA-256 before using the bytes.
const attachmentAvailability = `CASE WHEN i.attachment_name IS NOT NULL AND i.attachment_bytes BETWEEN 1 AND 15728640
  AND length(i.attachment_sha256)=64 AND i.attachment_sha256 NOT GLOB '*[^0-9a-f]*' THEN
  (SELECT count(*)>0 AND min(seq)=0 AND max(seq)=count(*)-1 AND
    sum(3 * (length(body_base64)/4) - CASE WHEN substr(body_base64,-2)='==' THEN 2
      WHEN substr(body_base64,-1)='=' THEN 1 ELSE 0 END)=i.attachment_bytes
    FROM staging_attachment_chunks WHERE inquiry_id=i.id) ELSE 0 END`;
const contactColumns = `i.id, i.fields_json, i.created_at, i.attachment_name, i.attachment_bytes,
  coalesce(s.status, 'pending') AS status, coalesce(s.updated_at_ms, i.created_at * 1000) AS updated_at_ms,
  ${attachmentAvailability} AS attachment_recoverable, unixepoch() AS now,
  sales.state AS sales_state, sales.first_attempt_at AS sales_first, sales.attempted_at AS sales_last,
  receipt.state AS receipt_state, receipt.first_attempt_at AS receipt_first, receipt.attempted_at AS receipt_last`;
const deliveryJoins = `LEFT JOIN staging_deliveries AS sales ON sales.inquiry_id = i.id AND sales.kind = 'sales'
  LEFT JOIN staging_deliveries AS receipt ON receipt.inquiry_id = i.id AND receipt.kind = 'receipt'`;
const contactOrder = "ORDER BY i.created_at DESC, i.id DESC";
const followupColumns = "id, inquiry_id, content, type, author, created_at_ms";

function adminData(data) {
  return Response.json(
    { success: true, data },
    { headers: { "Cache-Control": "no-store" } }
  );
}
function positiveInteger(value, fallback, maximum) {
  const n = Number.parseInt(value ?? "", 10);
  return Number.isFinite(n) && n > 0 ? Math.min(n, maximum) : fallback;
}
function pagination(params) {
  const limit = positiveInteger(params.get("limit"), 50, 100);
  const page = positiveInteger(
    params.get("page"),
    1,
    Math.floor(Number.MAX_SAFE_INTEGER / limit)
  );
  return { page, limit, offset: (page - 1) * limit };
}
function formatFollowup(row) {
  return {
    id: row.id,
    contactId: row.inquiry_id,
    content: row.content,
    type: row.type,
    author: row.author,
    createdAt: new Date(row.created_at_ms).toISOString(),
  };
}
function formatContact(row, followUps, env) {
  const fields = JSON.parse(row.fields_json);
  const attachmentRecoverable = Boolean(row.attachment_recoverable);
  const deliveries = [];
  for (const kind of ["sales", "receipt"]) {
    const state = row[`${kind}_state`];
    if (!state) continue;
    const delivery = {
      kind,
      state,
      attempted_at: row[`${kind}_last`],
      first_attempt_at: row[`${kind}_first`],
      now: row.now,
      fields_json: row.fields_json,
      attachment_name: row.attachment_name,
    };
    deliveries.push({
      kind,
      state,
      canRetry: canRetryDelivery(delivery, env, attachmentRecoverable),
      needsReview: deliveryNeedsReview(delivery),
    });
  }
  return {
    id: row.id,
    name:
      fields.name ||
      [fields.firstName, fields.lastName].filter(Boolean).join(" "),
    email: fields.email ?? "",
    company: fields.company ?? "",
    phone: fields.phone ?? "",
    message: fields.message ?? "",
    inquiryType: fields.inquiryType ?? "",
    productName: fields.productName ?? "",
    attachmentName: row.attachment_name,
    attachmentSize: row.attachment_bytes,
    createdAt: new Date(row.created_at * 1000).toISOString(),
    updatedAt: new Date(row.updated_at_ms).toISOString(),
    status: row.status,
    followUps,
    attachmentRecoverable,
    deliveries,
  };
}
async function listContacts(env, params) {
  const db = env.INQUIRY_DB;
  const { page, limit, offset } = pagination(params);
  const conditions = [],
    values = [];
  const status = params.get("status");
  if (status && status !== "all") {
    conditions.push("coalesce(s.status, 'pending') = ?");
    values.push(status);
  }
  const search = params.get("search");
  if (search) {
    // instr treats user input literally, including percent and underscore.
    const searchable = [
      "coalesce(nullif(json_extract(i.fields_json,'$.name'),''), trim(coalesce(json_extract(i.fields_json,'$.firstName'),'') || ' ' || coalesce(json_extract(i.fields_json,'$.lastName'),'')))",
      ...["email", "company", "message"].map(
        key => `json_extract(i.fields_json,'$.${key}')`
      ),
    ];
    conditions.push(
      `(${searchable.map(expr => `instr(lower(${expr}), lower(?)) > 0`).join(" OR ")})`
    );
    values.push(search, search, search, search);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const window = `${where} ${contactOrder} LIMIT ? OFFSET ?`;
  const args = [...values, limit, offset];
  const [n, rows, notes] = await db.batch([
    db
      .prepare(`SELECT count(*) AS n ${contactTables} ${where}`)
      .bind(...values),
    db
      .prepare(
        `SELECT ${contactColumns} ${contactTables} ${deliveryJoins} ${window}`
      )
      .bind(...args),
    db
      .prepare(
        `SELECT ${followupColumns} FROM staging_admin_followups
      WHERE inquiry_id IN (SELECT i.id ${contactTables} ${window}) ORDER BY created_at_ms, rowid`
      )
      .bind(...args),
  ]);
  const byId = new Map();
  for (const row of notes.results) {
    if (!byId.has(row.inquiry_id)) byId.set(row.inquiry_id, []);
    byId.get(row.inquiry_id).push(formatFollowup(row));
  }
  const total = n.results[0].n;
  return adminData({
    contacts: rows.results.map(row =>
      formatContact(row, byId.get(row.id) ?? [], env)
    ),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}
function statusStatement(db, id, status, timestamp) {
  return db
    .prepare(
      `INSERT INTO staging_admin_inquiry_state(inquiry_id, status, updated_at_ms)
    SELECT id, ?, ? FROM staging_inquiries WHERE id = ?
    ON CONFLICT(inquiry_id) DO UPDATE SET status=excluded.status, updated_at_ms=excluded.updated_at_ms`
    )
    .bind(status, timestamp, id);
}
async function getContact(env, id, updates = []) {
  const db = env.INQUIRY_DB;
  const result = await db.batch([
    ...updates,
    db
      .prepare(
        `SELECT ${contactColumns} ${contactTables} ${deliveryJoins} WHERE i.id = ?`
      )
      .bind(id),
    db
      .prepare(
        `SELECT ${followupColumns} FROM staging_admin_followups WHERE inquiry_id = ? ORDER BY created_at_ms, rowid`
      )
      .bind(id),
  ]);
  const record = result.at(-2).results[0];
  return record
    ? adminData(
        formatContact(record, result.at(-1).results.map(formatFollowup), env)
      )
    : adminError("Contact not found", 404);
}
async function updateStatus(env, id, payload) {
  if (!contactStatuses.includes(payload.status))
    return adminError("Invalid status value", 400);
  return getContact(env, id, [
    statusStatement(env.INQUIRY_DB, id, payload.status, Date.now()),
  ]);
}
async function addFollowup(db, id, payload) {
  if (typeof payload.content !== "string" || !payload.content.trim())
    return adminError("Follow-up content is required", 400);
  const content = payload.content.trim(),
    now = Date.now(),
    noteId = crypto.randomUUID();
  const type = followupTypes.includes(payload.type) ? payload.type : "Internal";
  const statements = [
    db
      .prepare(
        `INSERT INTO staging_admin_followups(id,inquiry_id,content,type,created_at_ms)
    SELECT ?, id, ?, ?, ? FROM staging_inquiries WHERE id = ?`
      )
      .bind(noteId, content, type, now, id),
  ];
  if (contactStatuses.includes(payload.status))
    statements.push(statusStatement(db, id, payload.status, now));
  statements.push(
    db
      .prepare(
        `SELECT ${followupColumns} FROM staging_admin_followups WHERE id = ?`
      )
      .bind(noteId)
  );
  const result = (await db.batch(statements)).at(-1).results[0];
  return result
    ? adminData(formatFollowup(result))
    : adminError("Contact not found", 404);
}
async function adminBusiness(request, env) {
  const { pathname, searchParams } = new URL(request.url);
  const db = env.INQUIRY_DB;
  if (
    pathname === "/api/admin/contacts" ||
    pathname === "/api/admin/statistics" ||
    pathname === "/api/admin/analytics"
  ) {
    if (request.method !== "GET") return adminError("Use GET.", 405, "GET");
    if (pathname === "/api/admin/contacts")
      return listContacts(env, searchParams);
    // This staging application does not collect page views or browser sessions.
    if (pathname === "/api/admin/analytics") {
      const { page, limit } = pagination(searchParams);
      return adminData({
        collectionEnabled: false,
        analytics: [],
        pagination: { page, limit, total: 0, totalPages: 0 },
      });
    }
    const days = positiveInteger(searchParams.get("days"), 7, 90);
    const end = new Date();
    const contacts = await db
      .prepare(
        `SELECT count(*) AS total, count(*) FILTER (WHERE coalesce(s.status,'pending')='pending') AS pending ${contactTables}`
      )
      .first();
    return adminData({
      contacts,
      analytics: { collectionEnabled: false, pageViews: 0, uniqueVisitors: 0 },
      popularPages: [],
      period: {
        days,
        startDate: new Date(end.getTime() - days * 86400000).toISOString(),
        endDate: end.toISOString(),
      },
    });
  }
  const route =
    /^\/api\/admin\/contacts\/([^/]+)(?:\/(status|followups))?$/.exec(pathname);
  if (!route) return adminError("Unknown admin endpoint.", 404);
  const [, rawId, action] = route;
  const method = !action ? "GET" : action === "status" ? "PATCH" : "POST";
  if (request.method !== method)
    return adminError(`Use ${method}.`, 405, method);
  let id;
  try {
    id = decodeURIComponent(rawId);
  } catch {
    return adminError("Invalid request.", 400);
  }
  if (!action) return getContact(env, id);
  const payload = await readAdminJson(request);
  if (payload instanceof Response) return payload;
  return action === "status"
    ? updateStatus(env, id, payload)
    : addFollowup(db, id, payload);
}
