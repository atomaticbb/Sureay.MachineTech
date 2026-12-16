// Windows handoff for the production Worker routes using in-memory SQLite and
// a fake mail provider. Reuse installed dependency packages read-only.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

function useLocalDependencies(parentURL) {
  registerHooks({
    resolve(specifier, context, next) {
      try {
        return next(specifier, context);
      } catch (error) {
        if (error.code !== "ERR_MODULE_NOT_FOUND" ||
            !["zod", "bcryptjs"].includes(specifier)) throw error;
        return next(specifier, { ...context, parentURL });
      }
    },
  });
}

const repo = new URL("../../", import.meta.url);
const existingDependencies = new URL("../SureayMachineTech/package.json", repo).href;
const mode = process.argv[2];
if (!mode) {
  const bootstrap = "import { registerHooks } from 'node:module';(" +
    useLocalDependencies.toString() + ")(" + JSON.stringify(existingDependencies) + ");";
  const result = spawnSync(process.execPath, [
    "--import", "data:text/javascript," + encodeURIComponent(bootstrap),
    "--test", "deploy/staging/catalog.test.mjs", "deploy/staging/delivery.test.mjs",
  ], { cwd: fileURLToPath(repo), stdio: "inherit" });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} else if (mode === "--sample") {
  const path = process.argv[3] ?? "/products/single-shaft";
  const message = process.argv[4] ?? "Please quote 40 replacement blades.";
  assert.match(path, /^\/(?!\/)/, "Use a pathname such as /contact or /products/single-shaft.");
  useLocalDependencies(existingDependencies);
  await exercise(path, message);
} else {
  throw new Error("Usage: node deploy/staging/check-mail-local.mjs [--sample /pathname \"Example message\"]");
}

async function exercise(path, message) {
  const { DatabaseSync } = await import("node:sqlite");
  const { default: worker } = await import("../production/worker.mjs");
  const db = new DatabaseSync(":memory:");
  const originalFetch = globalThis.fetch;
  try {
    for (const filename of ["schema.sql", "catalog-schema.sql"]) {
      db.exec(readFileSync(new URL(filename, import.meta.url), "utf8"));
    }
    const sent = [];
    globalThis.fetch = async (url, options) => {
      assert.equal(url, "https://api.resend.com/emails");
      assert.equal(options.method, "POST");
      assert.equal(options.headers.Authorization, "Bearer fake-test-key");
      sent.push({ key: options.headers["Idempotency-Key"], ...JSON.parse(options.body) });
      return Response.json({ id: "mock-" + sent.length });
    };
    function prepare(sql, args = []) {
      return {
        bind: (...values) => prepare(sql, values),
        first: (key) => {
          const row = db.prepare(sql).get(...args);
          return key ? row?.[key] ?? null : row ?? null;
        },
        run: () => ({ meta: db.prepare(sql).run(...args) }),
        all: () => ({ results: db.prepare(sql).all(...args) }),
      };
    }
    const env = {
      INQUIRY_DB: { prepare, batch: statements => statements.map(command => command.run()) },
      INQUIRY_RATE_LIMIT: { limit: async () => ({ success: true }) },
      INQUIRY_MAIL_MODE: "production",
      INQUIRY_FROM: "inquiry@example.invalid",
      INQUIRY_REPLY_TO: "sales@example.invalid",
      INQUIRY_SALES_RECIPIENTS: "sales@example.invalid",
      RESEND_API_KEY: "fake-test-key",
    };
    const jobs = [];
    const ctx = { waitUntil: job => jobs.push(job) };
    const email = "alex@example.invalid";
    const body = new FormData();
    for (const [key, value] of Object.entries({ email, sourcePath: path, firstName: "Alex", lastName: "Taylor", message })) {
      body.set(key, value);
    }
    const drawing = new File(["%PDF-1.7\n%%EOF"], "test-drawing.pdf", { type: "application/pdf" });
    body.set("attachment", drawing);
    const origin = "https://sureay.com";
    const inquiry = await worker.fetch(new Request(origin + "/api/contact", { method:"POST", body }), env, ctx);
    const catalog = await worker.fetch(new Request(origin + "/api/catalog-download", {
      method: "POST", headers: { "Content-Type":"application/json" },
      body: JSON.stringify({ email, sourcePath: path }),
    }), env, ctx);
    await Promise.all(jobs);
    console.log("/api/contact -> " + inquiry.status);
    console.log("/api/catalog-download -> " + catalog.status);
    assert.equal(inquiry.status, 201, await inquiry.text());
    assert.equal(catalog.status, 200, await catalog.text());
    assert.equal(sent.length, 3);
    const digest = Buffer.from(await drawing.arrayBuffer()).toString("base64");
    const sales = sent.find(mail => mail.key.endsWith("/sales"));
    const receipt = sent.find(mail => mail.key.endsWith("/receipt"));
    const download = sent.find(mail => mail.key.startsWith("catalog-download/"));
    assert.equal(sales?.attachments?.[0]?.content, digest);
    assert.deepEqual(receipt?.attachments?.map(file => file.content_id), ["sureay-machinery-logo"]);
    for (const mail of [receipt, download, sales]) {
      assert.ok(mail?.html && mail?.text);
      console.log("\n" + mail.subject);
      console.log("To: " + mail.to.join(", ") + " | Reply-To: " + mail.reply_to);
      console.log("Attachments: " + (mail.attachments?.map(file => file.filename).join(", ") || "(none)"));
      console.log(mail.text);
    }
    console.log("\n3 simulated messages captured; no outbound email.");
  } finally {
    globalThis.fetch = originalFetch;
    db.close();
  }
}
