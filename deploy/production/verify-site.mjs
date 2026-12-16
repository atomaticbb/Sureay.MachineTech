import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { tsImport } from "tsx/esm/api";
import { defaultProducts } from "../../prisma/default-products.mjs";

const usage =
  "Usage: node deploy/production/verify-site.mjs --origin http://127.0.0.1:8787\n       node deploy/production/verify-site.mjs http://localhost:8787";
const args = process.argv.slice(2);
if (args.length === 1 && ["-h", "--help"].includes(args[0])) {
  console.log(usage);
  process.exit(0);
}
const value =
  args.length === 1
    ? args[0]
    : args.length === 2 && args[0] === "--origin"
      ? args[1]
      : undefined;
const local = URL.canParse(value ?? "") ? new URL(value) : null;
if (
  !local ||
  !["http:", "https:"].includes(local.protocol) ||
  !["localhost", "127.0.0.1", "[::1]"].includes(local.hostname) ||
  local.username ||
  local.password ||
  local.pathname !== "/" ||
  local.search ||
  local.hash
) {
  console.error(
    `Supply a loopback origin without credentials, path or query.\n${usage}`
  );
  process.exit(2);
}
const site = "https://sureay.com";
const [i18n, routing, sectors, handbook] = await Promise.all([
  tsImport("../../client/src/lib/i18n.ts", import.meta.url),
  tsImport("../../shared/catalog-routing.ts", import.meta.url),
  tsImport("../../scripts/catalog/constants.ts", import.meta.url),
  tsImport("../../client/src/lib/catalogPdf.ts", import.meta.url),
]);
const deniesIndexing = /\b(?:noindex|none)\b/i;

async function get(path, status = 200) {
  const url = new URL(path, local);
  assert.equal(url.origin, local.origin, `Unexpected non-local URL ${path}`);
  const response = await fetch(url, {
    redirect: "manual",
    credentials: "omit",
    signal: AbortSignal.timeout(20000),
  });
  assert.equal(
    response.status,
    status,
    `${path} returned ${response.status}, expected ${status}`
  );
  return response;
}
function media(response, expected, path) {
  const type = (response.headers.get("content-type") ?? "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  assert(
    expected.includes(type),
    `${path} is ${type}, expected ${expected.join(" or ")}`
  );
}
function publicResponse(response, path) {
  assert.doesNotMatch(
    response.headers.get("x-robots-tag") ?? "",
    deniesIndexing,
    `${path} returned an indexing restriction`
  );
}
function sitemapPaths(xml) {
  const result = new Set();
  for (const match of xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) {
    const url = new URL(match[1]);
    assert.equal(
      url.origin,
      site,
      `Wrong canonical sitemap host at ${url.pathname}`
    );
    assert(
      !url.username &&
        !url.password &&
        !url.search &&
        !url.hash &&
        !result.has(url.pathname),
      `Invalid or duplicate sitemap URL ${url.pathname}`
    );
    result.add(url.pathname);
  }
  assert(
    result.has("/") && result.has("/products") && result.has("/contact"),
    "Sitemap missing core pages"
  );
  return result;
}
function attributes(tag) {
  return Object.fromEntries(
    Array.from(tag.matchAll(/\s([^\s=/>]+)\s*=\s*(["'])([\s\S]*?)\2/g), m => [
      m[1].toLowerCase(),
      m[3],
    ])
  );
}
function tags(markup, name) {
  return Array.from(markup.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi")), m =>
    attributes(m[0])
  );
}

async function verifyPage(path, builtAssets) {
  const response = await get(path);
  publicResponse(response, path);
  media(response, ["text/html"], path);
  const raw = await response.text();
  const markup = raw.replace(
    /<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,
    ""
  );
  const head = /<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(markup)?.[1];
  assert(head, `${path} has no HTML head`);
  const lang = i18n.parseLangFromPath(path).lang;
  assert.equal(tags(markup, "html")[0]?.lang, lang, `${path} language`);
  assert.equal(
    tags(markup, "h1").length,
    1,
    `${path} must have one prerendered H1`
  );
  assert.match(
    head,
    /<title\b[^>]*>[^<]*\S[^<]*<\/title>/i,
    `${path} missing page title`
  );
  const metadata = tags(head, "meta");
  assert(
    metadata.some(
      tag => tag.name?.toLowerCase() === "description" && tag.content?.trim()
    ),
    `${path} missing page description`
  );
  const links = tags(head, "link");
  const canonicals = links.filter(
    tag => tag.rel?.toLowerCase() === "canonical"
  );
  assert.equal(canonicals.length, 1, `${path} canonical count`);
  assert.equal(
    new URL(canonicals[0].href).href,
    new URL(path, site).href,
    `${path} canonical target`
  );
  for (const meta of metadata) {
    if (["robots", "googlebot", "bingbot"].includes(meta.name?.toLowerCase())) {
      assert.doesNotMatch(
        meta.content ?? "",
        deniesIndexing,
        `${path} ${meta.name}`
      );
    }
  }
  const scripts = tags(raw, "script").filter(
    tag => tag.type === "module" && tag.src
  );
  const styles = links.filter(tag => tag.rel === "stylesheet");
  assert(
    scripts.length && styles.length,
    `${path} must load compiled JS and CSS`
  );
  for (const url of [
    ...scripts.map(tag => tag.src),
    ...links.filter(tag => tag.rel === "modulepreload").map(tag => tag.href),
  ]) {
    builtAssets.set(url, ["application/javascript", "text/javascript"]);
  }
  for (const tag of styles) builtAssets.set(tag.href, ["text/css"]);
}

async function verifyAssets(builtAssets) {
  for (const [path, types] of [
    ...builtAssets,
    ["/sureay-logo.svg", ["image/svg+xml"]],
    ["/images/home/blade-probe-inspection-360w.webp", ["image/webp"]],
    [
      "/fonts/inter-latin-wght-normal.woff2",
      ["font/woff2", "application/font-woff2"],
    ],
  ]) {
    const response = await get(path);
    media(response, types, path);
    assert(
      (await response.arrayBuffer()).byteLength > 0,
      `Empty asset ${path}`
    );
  }
  const pdfs = new Set([
    handbook.COMPLETE_CATALOG_FILENAME,
    ...Object.values(sectors.SECTOR_CONFIG).map(sector => sector.filename),
  ]);
  assert.equal(
    pdfs.size,
    7,
    "Expected the complete handbook and six sector PDFs"
  );
  for (const file of pdfs) {
    const path = `/catalogs/${file}`;
    const response = await get(path);
    media(response, ["application/pdf"], path);
    const content = Buffer.from(await response.arrayBuffer());
    assert.equal(
      content.subarray(0, 5).toString(),
      "%PDF-",
      `${file} PDF signature`
    );
    assert.match(
      content.subarray(-1024).toString("latin1"),
      /%%EOF\s*$/,
      `${file} PDF trailer`
    );
  }
  return pdfs.size;
}

async function verifyRouting() {
  const query = "?utm_source=local-check&part=A%2FB";
  const redirects = [
    ...routing.CATEGORY_REDIRECTS,
    {
      from: "/products/wood-chipper-blades-standard",
      to: "/products/wood-chipper-blades",
    },
    {
      from: "/products/factory-direct-shredder-blades",
      to: "/categories/shredder-blades",
    },
  ];
  for (const { from, to } of redirects) {
    for (const prefix of ["", "/fr"]) {
      const path = `${prefix}${from}/${query}`;
      const response = await get(path, 301);
      const target = new URL(prefix + to, local);
      target.search = query;
      const expected = target.pathname + target.search + target.hash;
      assert.equal(
        response.headers.get("location"),
        expected,
        `${path} redirect destination`
      );
      await response.body?.cancel();
    }
  }
  for (const [path, status] of [
    ...routing.RETIRED_PRODUCT_PATHS.map(path => [path, 410]),
    ["/fr/privacy-policy", 410],
    ["/ar/categories/cold-saw-blades", 410],
    ["/this-local-verification-page-does-not-exist", 404],
  ]) {
    const response = await get(path, status);
    assert.equal(response.headers.get("location"), null, path);
    assert.match(
      response.headers.get("x-robots-tag") ?? "",
      deniesIndexing,
      `${path} error response must be noindex`
    );
    await response.body?.cancel();
  }
}

async function verifyApis() {
  const list = await (await get("/api/products")).json();
  assert(
    list.success && Array.isArray(list.data) && list.data.length > 0,
    "Public product list is empty or invalid"
  );
  const published = defaultProducts.filter(product => product.isActive);
  assert.deepEqual(
    list.data.map(product => product.id).sort(),
    published.map(product => product.id).sort(),
    "Public product list must include every published product exactly once"
  );
  for (const product of published) {
    const item = list.data.find(entry => entry.id === product.id);
    assert.equal(item.name, product.name, `Public product name ${product.id}`);
    const detail = await (
      await get(`/api/products/${encodeURIComponent(product.id)}`)
    ).json();
    assert.equal(detail.success, true);
    assert.deepEqual(
      detail.data,
      item,
      `Product detail disagrees with listing for ${product.id}`
    );
  }
  const missing = await (
    await get("/api/products/nonexistent-local-qa-id", 404)
  ).json();
  assert.equal(missing.success, false, "Unknown product API response");
  const session = await (await get("/api/auth/me")).json();
  assert.equal(
    session.authenticated,
    false,
    "Anonymous session unexpectedly authenticated"
  );
  const denied = await (await get("/api/admin/contacts?limit=1", 401)).json();
  assert.equal(
    denied.success,
    false,
    "Anonymous admin query unexpectedly succeeded"
  );
  return list.data.length;
}

const robotsResponse = await get("/robots.txt");
media(robotsResponse, ["text/plain"], "/robots.txt");
const robots = await robotsResponse.text();
assert.match(
  robots,
  /^User-agent:\s*\*\s*$/im,
  "Missing generic robots policy"
);
assert.match(robots, /^Allow:\s*\/\s*$/im, "Missing public robots allow rule");
assert.doesNotMatch(
  robots,
  /^Disallow:\s*\/\s*$/im,
  "Staging disallow-all rule found"
);
assert.match(
  robots,
  /^Sitemap:\s*https:\/\/sureay\.com\/sitemap\.xml\s*$/im,
  "Wrong sitemap in robots.txt"
);
const sitemap = await get("/sitemap.xml");
publicResponse(sitemap, "/sitemap.xml");
media(sitemap, ["text/xml", "application/xml"], "/sitemap.xml");
const paths = sitemapPaths(await sitemap.text());
const expected = sitemapPaths(
  await readFile(
    new URL("../../client/public/sitemap.xml", import.meta.url),
    "utf8"
  )
);
for (const path of expected)
  assert(paths.has(path), `Served sitemap omits ${path}`);
for (const path of paths)
  assert(expected.has(path), `Served sitemap contains unexpected path ${path}`);
const languages = new Set(
  Array.from(paths, path => i18n.parseLangFromPath(path).lang)
);
assert.deepEqual(
  languages,
  new Set(i18n.PUBLISHED_LANGS),
  "Sitemap language coverage"
);
assert.equal(languages.size, 8, "Expected all eight published languages");
const builtAssets = new Map();
const queue = Array.from(paths);
for (let i = 0; i < queue.length; i += 8)
  await Promise.all(
    queue.slice(i, i + 8).map(path => verifyPage(path, builtAssets))
  );
const pdfs = await verifyAssets(builtAssets);
await verifyRouting();
const products = await verifyApis();
console.log(
  `Local production checks passed at ${local.origin}: ${paths.size} indexable pages, ${languages.size} languages, ${pdfs} PDFs, ${builtAssets.size} linked JS/CSS assets, ${products} listed products, redirects, retired URLs, assets and anonymous admin access.`
);
