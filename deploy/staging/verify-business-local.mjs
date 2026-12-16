// Run after the staging build with Wrangler 4.170.0 on PATH. This command
// provisions a disposable local Worker; it never accepts a remote base URL.
import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import { access, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import puppeteer from "puppeteer";

const production = process.argv[2] === "--production";
if (process.argv.length > (production ? 3 : 2)) {
  throw new Error("Usage: node verify-business-local.mjs [--production]");
}

const root = fileURLToPath(new URL("../../", import.meta.url));
const source = path.join(root, "deploy/staging");
const assets = path.join(root, "dist/public");
const temporary = await mkdtemp(path.join(tmpdir(), "sureay-business-"));
const config = path.join(temporary, "wrangler.json");
const persist = path.join(temporary, "state");
const downloads = path.join(temporary, "downloads");
const wrangler = process.env.WRANGLER_BIN || "wrangler";
const email = "staging-qa@example.invalid";
const username = "qa-admin";
const password = randomBytes(32).toString("hex");
const note = "QA follow-up after reviewing the drawing.";
const drawingName = "qa-part.dxf";
const drawing = Buffer.from("0\nSECTION\n2\nENTITIES\n0\nENDSEC\n0\nEOF\n");
const cliEnv = { ...process.env };
for (const key of Object.keys(cliEnv)) {
  if (/^(CLOUDFLARE_|CF_API_|RESEND_|INQUIRY_|ADMIN_|WRANGLER_)/.test(key)) delete cliEnv[key];
}
Object.assign(cliEnv, {
  CI: "true",
  XDG_CONFIG_HOME: path.join(temporary, "config"),
  CLOUDFLARE_CF_FETCH_ENABLED: "false",
  CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: "false",
  WRANGLER_SEND_METRICS: "false",
  WRANGLER_LOG_PATH: path.join(temporary, "logs"),
});
const exec = promisify(execFile);

async function d1(...args) {
  const result = await exec(wrangler, [
    "d1", "execute", "INQUIRY_DB", "--local", "--persist-to", persist,
    "--config", config, ...args,
  ], { cwd: temporary, env: cliEnv, maxBuffer: 4 * 1024 * 1024 });
  return result.stdout;
}

async function getLocalPort() {
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const port = socket.address().port;
  await new Promise((resolve, reject) => socket.close(error => error ? reject(error) : resolve()));
  return port;
}

async function waitForServer(child, origin, diagnostics) {
  for (let i = 0; i < 120; i++) {
    if (child.exitCode !== null || child.signalCode) break;
    const response = await fetch(origin + "/robots.txt").catch(() => null);
    if (response?.ok && (await response.text()).split(/\r?\n/).includes(production ? "Allow: /" : "Disallow: /")) return;
    await delay(500);
  }
  throw new Error("Local Wrangler did not start. " + diagnostics());
}

async function stop(child) {
  if (!child || child.exitCode !== null || child.signalCode) return;
  const exit = once(child, "exit");
  child.kill("SIGTERM");
  if (!await Promise.race([exit.then(() => true), delay(5000, false, { ref: false })])) {
    child.kill("SIGKILL");
    await exit;
  }
}

async function browserOptions() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    return { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH };
  }
  const { pinnedBrowserOptions } = await import("./browser/qa-chromium.mjs");
  return pinnedBrowserOptions();
}

function watch(page, origin, pathname, method) {
  return page.waitForResponse(res => res.url() === origin + pathname && res.request().method() === method);
}

async function clickButton(page, pattern) {
  const button = await page.waitForFunction(source => {
    const regex = new RegExp(source);
    return Array.from(document.querySelectorAll("button")).find(b => b.offsetWidth && regex.test(b.innerText));
  }, {}, pattern);
  await button.asElement().click();
  await button.dispose();
}

async function downloadedFile(name, expected) {
  const file = path.join(downloads, name);
  for (let attempt = 0; attempt < 100; attempt++) {
    const bytes = await readFile(file).catch(error => {
      if (error.code !== "ENOENT") throw error;
    });
    if (bytes) {
      assert.deepEqual(bytes, expected, "Download bytes must match " + name);
      await rm(file);
      return;
    }
    await delay(100);
  }
  throw new Error("No completed browser download: " + name + " (files: " + (await readdir(downloads)).join(", ") + ")");
}

async function inquiry(page, origin) {
  await page.goto(origin + "/contact");
  await page.waitForSelector("input[name=firstName]");
  await page.type("input[name=firstName]", "QA");
  await page.type("input[name=lastName]", "Buyer");
  await page.type("input[name=email]", email);
  await page.type("textarea[name=message]", "Please review the enclosed staging drawing.");
  await (await page.$("input[type=file]")).uploadFile(path.join(temporary, drawingName));
  await page.waitForFunction(name => document.querySelector("form").innerText.includes(name), {}, drawingName);
  // Lose the first successful acknowledgement, after the Worker has persisted the
  // inquiry. The user retries the unchanged form through its actual submit button.
  await page.evaluate(() => {
    const send = window.fetch.bind(window);
    window.fetch = async (...args) => {
      const response = await send(...args);
      if (new URL(response.url).pathname === "/api/contact" && response.ok) {
        window.fetch = send;
        await response.clone().arrayBuffer();
        throw new TypeError("Simulated lost acknowledgement");
      }
      return response;
    };
  });
  const submit = async () => {
    const [res] = await Promise.all([
      watch(page, origin, "/api/contact", "POST"),
      page.click("form button[type=submit]"),
    ]);
    return { status: res.status(), key: res.request().headers()["idempotency-key"], json: await res.json() };
  };
  const first = await submit();
  assert.equal(first.status, 201);
  assert.ok(first.key);
  await page.waitForSelector('form [role="alert"]');
  const retry = await submit();
  assert.equal(retry.status, 200);
  assert.equal(retry.key, first.key);
  assert.equal(retry.json.data.contactId, first.json.data.contactId);
  await page.waitForFunction(() => !document.querySelector("input[name=firstName]"));
  return first.json.data.contactId;
}

async function catalog(page, origin, route, name) {
  await page.goto(origin + route);
  await clickButton(page, "(?:Catalog|catalog).*(?:PDF|pdf)|Download.*Catalog");
  const fields = await page.waitForFunction(() => Array.from(document.querySelectorAll("form"))
    .find(f => f.querySelector('input[type="email"]') && !f.querySelector("textarea")));
  const form = fields.asElement();
  await (await form.$('input[type="email"]')).type(email);
  const [registration] = await Promise.all([
    watch(page, origin, "/api/catalog-download", "POST"),
    (await form.$('button[type="submit"]')).click(),
  ]);
  assert.equal(registration.status(), 200);
  await downloadedFile(name, await readFile(path.join(assets, "catalogs/sureay-complete-product-catalog.pdf")));
}

async function admin(page, origin, id) {
  const detail = "/api/admin/contacts/" + encodeURIComponent(id);
  const attachment = detail + "/attachment";
  for (const url of ["/api/admin/contacts", detail, attachment]) {
    assert.equal((await fetch(origin + url)).status, 401, url);
  }
  await page.goto(origin + "/admin");
  await page.waitForSelector("#username");
  assert.equal(new URL(page.url()).pathname, "/admin/login");
  await page.type("#username", username);
  await page.type("#password", password);
  const [login] = await Promise.all([
    watch(page, origin, "/api/auth/login", "POST"),
    page.click('form button[type="submit"]'),
  ]);
  assert.equal(login.status(), 200);
  await clickButton(page, "QA Buyer");
  await page.waitForSelector('a[href$="/attachment"]');
  const cookie = (await page.browserContext().cookies()).find(c => c.name.startsWith("__Host-"));
  assert.ok(cookie?.httpOnly && cookie.secure && cookie.sameSite === "Strict");
  await page.click('a[href$="/attachment"]');
  await downloadedFile(drawingName, drawing);

  await page.type("textarea", note);
  await clickButton(page, "保持状态不变");
  const replied = await page.waitForFunction(() => Array.from(document.querySelectorAll('[role="option"]'))
    .find(option => option.innerText.includes("已回复")));
  await replied.asElement().click();
  await replied.dispose();
  const [followup] = await Promise.all([
    watch(page, origin, detail + "/followups", "POST"),
    clickButton(page, "^添加跟进$"),
  ]);
  assert.ok(followup.ok());
  await page.waitForFunction(value => document.body.innerText.includes(value), {}, note);
  const current = await page.evaluate(async pathname => (await (await fetch(pathname)).json()).data.status, detail);
  assert.equal(current, "replied");
  const change = await page.evaluate(async pathname => {
    const res = await fetch(pathname + "/status", {
      method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "closed" }),
    });
    return res.status;
  }, detail);
  assert.equal(change, 200);
  await page.reload();
  await clickButton(page, "QA Buyer");
  await page.waitForFunction(value => document.body.innerText.includes(value), {}, note);
  const saved = await page.evaluate(async pathname => (await (await fetch(pathname)).json()).data, detail);
  assert.equal(saved.status, "closed");
  assert.equal(saved.followUps.length, 1);
  assert.equal(saved.followUps[0].content, note);
  const [logout] = await Promise.all([
    watch(page, origin, "/api/auth/logout", "POST"),
    clickButton(page, "^退出$"),
  ]);
  assert.equal(logout.status(), 200);
  await page.waitForSelector("#username");
  assert.equal((await page.evaluate(async pathname => (await fetch(pathname)).status, attachment)), 401);
  // Verify server revocation in addition to the browser clearing its cookie.
  assert.equal((await fetch(origin + attachment, { headers: { Cookie: cookie.name + "=" + cookie.value } })).status, 401);
}

let child, browser;
try {
  await access(path.join(assets, "index.html"));
  await mkdir(downloads);
  await mkdir(cliEnv.XDG_CONFIG_HOME);
  await writeFile(path.join(temporary, drawingName), drawing);
  await writeFile(config, JSON.stringify({
    name: "sureay-local-business-test", main: path.join(root, production ? "deploy/production/worker.mjs" : "deploy/staging/worker.mjs"), compatibility_date: "2026-11-23",
    assets: { binding: "ASSETS", directory: assets, html_handling: "drop-trailing-slash", not_found_handling: "none", run_worker_first: true },
    d1_databases: [{ binding: "INQUIRY_DB", database_name: "sureay-qa", database_id: randomUUID() }],
    ratelimits: [{ name: "INQUIRY_RATE_LIMIT", namespace_id: "1", simple: { limit: 3, period: 60 } }],
    vars: {
      INQUIRY_SALES_RECIPIENTS: production ? "sales@example.invalid,owner@example.invalid" : email,
      ...(production && { INQUIRY_MAIL_MODE: "production", INQUIRY_REPLY_TO: "sales@example.invalid" }),
      ADMIN_USERNAME: username, ADMIN_PASSWORD: password,
    },
  }), { mode: 0o600 });
  const schemas = ["schema.sql", "admin-schema.sql", "catalog-schema.sql"];
  const sql = await Promise.all(schemas.map(name => readFile(path.join(source, name), "utf8")));
  const sqlPath = path.join(temporary, "schema.sql");
  await writeFile(sqlPath, sql.join("\n"));
  await d1("--file", sqlPath);

  const port = await getLocalPort();
  const origin = "http://127.0.0.1:" + port;
  child = spawn(wrangler, [
    "dev", "--local", "--config", config, "--persist-to", persist, "--ip", "127.0.0.1",
    "--port", String(port), "--inspector-port", "0",
  ], { cwd: temporary, env: cliEnv, stdio: ["ignore", "pipe", "pipe"] });
  let output = "";
  for (const stream of [child.stdout, child.stderr]) {
    stream.on("data", data => { output = (output + data.toString()).slice(-4000); });
  }
  await waitForServer(child, origin, () => output.replaceAll(password, "[redacted]"));
  if (production) {
    const verification = await exec(process.execPath, [
      path.join(root, "deploy/production/verify-site.mjs"), origin,
    ], { cwd: root, env: cliEnv, maxBuffer: 1024 * 1024 });
    console.log(verification.stdout.trim());
  }
  browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"], ...await browserOptions() });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.setRequestInterception(true);
  page.on("request", req => {
    if (/^https?:/.test(req.url()) && new URL(req.url()).origin !== origin) void req.abort();
    else void req.continue();
  });
  await page.evaluateOnNewDocument(() => localStorage.setItem("sureay_cookie_v2", "denied"));
  const session = await page.createCDPSession();
  await session.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: downloads });
  const id = await inquiry(page, origin);
  await catalog(page, origin, "/products", "sureay-complete-product-catalog.pdf");
  await catalog(page, origin, "/products/wood-chipper-blades", "sureay-catalog.pdf");
  await admin(page, origin, id);
  const dbQuery = `SELECT (SELECT COUNT(*) FROM staging_inquiries) AS inquiries,
    (SELECT COUNT(*) FROM staging_deliveries WHERE state='pending') AS pending_emails,
    (SELECT COUNT(*) FROM staging_catalog_downloads WHERE product_id IS NULL) AS list_downloads,
    (SELECT COUNT(*) FROM staging_catalog_downloads WHERE product_id='wood-chipper-blades') AS product_downloads`;
  const command = await d1("--command", dbQuery, "--json");
  assert.deepEqual(JSON.parse(command)[0].results[0], {
    inquiries: 1, pending_emails: 2, list_downloads: 1, product_downloads: 1,
  });
  console.log("Local business checks passed: inquiry replay, both handbook gates, admin login, attachment recovery, follow-up, status persistence and session revocation.");
} finally {
  await browser?.close();
  await stop(child);
  await rm(temporary, { recursive: true, force: true });
}
