import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import worker from "../production/worker.mjs";

function fixture(t) {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("./catalog-schema.sql", import.meta.url), "utf8"));
  t.after(() => db.close());
  const sent = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    sent.push({ url, options, message: JSON.parse(options.body) });
    return Response.json({ id: "mock-provider-id" });
  });
  function statement(sql, values = []) {
    return {
      bind: (...args) => statement(sql, args),
      run: () => ({ meta: db.prepare(sql).run(...values) }),
    };
  }
  const env = {
    INQUIRY_DB: {
      prepare: statement,
      batch: statements => statements.map(command => command.run()),
    },
    RESEND_API_KEY: "test",
    INQUIRY_FROM: "Sureay <sender@example.invalid>",
    INQUIRY_SALES_RECIPIENTS: "sales@example.invalid",
  };
  async function register(config, email, productId, sourcePath, referer) {
    const request = new Request("https://sureay.com/api/catalog-download", {
      method: "POST", headers: { "Content-Type": "application/json", ...(referer ? { Referer: referer } : {}) },
      body: JSON.stringify({ email, productId, sourcePath }),
    });
    const tasks = [];
    const response = await worker.fetch(request, config, { waitUntil(job) { tasks.push(job); } });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true });
    await Promise.all(tasks);
    return db.prepare("SELECT id,email,product_id FROM staging_catalog_downloads ORDER BY rowid DESC LIMIT 1").get();
  }
  return { env, sent, register };
}

test("production catalog registration notifies both configured sales inboxes once; replies go to the lead", async t => {
  const { env, sent, register } = fixture(t);
  const lead = "buyer+catalog@example.invalid";
  const product = "industrial-blade";
  const config = { ...env, INQUIRY_MAIL_MODE: "production", INQUIRY_REPLY_TO: "support@example.invalid",
    INQUIRY_SALES_RECIPIENTS: "sales@example.invalid, owner@example.invalid, Sales@example.invalid" };
  const row = await register(config, lead, product, "/fr/products/industrial-blade?private=true#download");
  assert.equal(row.email, lead);
  assert.equal(row.product_id, product);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, "https://api.resend.com/emails");
  assert.equal(sent[0].options.method, "POST");
  assert.equal(sent[0].options.headers["Idempotency-Key"], `catalog-download/${row.id}`);
  const { message } = sent[0];
  assert.equal(message.from, env.INQUIRY_FROM);
  assert.deepEqual(message.to, ["sales@example.invalid", "owner@example.invalid"]);
  assert.equal(message.reply_to, lead);
  assert.equal(message.subject, "[图册下载申请] " + lead);
  assert.match(message.text, /下载发起页: https:\/\/sureay.com\/fr\/products\/industrial-blade/);
  assert.match(message.text, /关联产品: industrial-blade/);
  assert.ok(message.html.includes('href="https://sureay.com/fr/products/industrial-blade"'));
  assert.ok(message.html.includes('href="mailto:buyer%2Bcatalog@example.invalid"'));
  assert.doesNotMatch(message.html + message.text, /private|#download|已完成/);
});

test("staging notifies only its configured test inbox, and every valid registration is saved", async t => {
  const { env, sent, register } = fixture(t);
  const other = await register(env, "buyer@example.invalid");
  assert.equal(other.email, "buyer@example.invalid");
  assert.equal(sent.length, 0);
  const match = await register(env, "SALES@example.invalid");
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].message, {
    from: env.INQUIRY_FROM, to: ["sales@example.invalid"],
    subject: "[Sureay staging] Catalog download",
    text: `Catalog download lead\nEmail: ${match.email}`,
  });
  for (const override of [
    { INQUIRY_FROM: "unusable sender" },
    { INQUIRY_SALES_RECIPIENTS: "sales@example.invalid,\nowner@example.invalid" },
    { INQUIRY_MAIL_MODE: "unknown" },
    { RESEND_API_KEY: "" },
  ]) {
    const row = await register({ ...env, ...override }, "sales@example.invalid");
    assert.equal(row.email, "sales@example.invalid");
  }
  assert.equal(sent.length, 1);
});

test("production catalog only reports the actual submission page, never one guessed from product ID", async t => {
  const { env, sent, register } = fixture(t);
  const config = { ...env, INQUIRY_MAIL_MODE: "production", INQUIRY_REPLY_TO: "support@example.invalid" };
  const buyer = "buyer@example.invalid";
  await register(config, buyer, "industrial-blade", "//evil.example", "https://sureay.com.evil.example/");
  assert.match(sent[0].message.text, /下载发起页: 未记录/);
  assert.doesNotMatch(sent[0].message.html, /evil|\/products\/industrial-blade/);
  await register(config, buyer, undefined, undefined, "https://sureay.com/products?ref=secret");
  assert.match(sent[1].message.text, /下载发起页: https:\/\/sureay\.com\/products/);
  assert.doesNotMatch(sent[1].message.html, /secret|关联产品/);
  assert.equal(sent.length, 2);
});
