import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";

const args = process.argv.slice(2);
const waitForRollout = args.includes("--wait");
const origin = args.find(arg => arg !== "--wait") ?? "https://sureay-staging.idolovexq.workers.dev";
async function request(path, method = "GET") {
  const response = await fetch(new URL(path, origin), {
    method,
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
  assert.equal(response.status, 200, `${path} returned HTTP ${response.status}`);
  assert.match(response.headers.get("X-Robots-Tag") ?? "", /noindex/i, path);
  return response;
}

async function verifySite() {
  for (const [path, lang] of [
    ["/", "en"],
    ["/contact", "en"],
    ["/products", "en"],
    ["/products/lithium-battery-slitting-knives", "en"],
    ["/metal-industry", "en"],
    ["/fr/products", "fr"],
    ["/ar/contact", "ar"],
  ]) {
    const response = await request(path);
    const html = await response.text();
    assert.match(html, new RegExp(`<html\\b[^>]*\\blang=["']${lang}["']`, "i"), path);
    assert.match(html, /<h1\b[^>]*>/i, path);
    console.log("OK", path);
  }

  for (const [path, type] of [
    ["/images/home/blade-probe-inspection-360w.webp", "image/webp"],
    ["/catalogs/sureay-complete-product-catalog.pdf", "application/pdf"],
  ]) {
    const response = await request(path, "HEAD");
    assert.equal(response.headers.get("Content-Type")?.split(";")[0], type, path);
    console.log("OK", path);
  }
}

// During rollout, an edge can briefly serve the previous Worker and its assets.
const deadline = Date.now() + (waitForRollout ? 120_000 : 0);
for (;;) {
  try {
    await verifySite();
    break;
  } catch (error) {
    if (Date.now() >= deadline) throw error;
    console.warn("Waiting for the staging release:", error.message);
    await delay(5000);
  }
}
