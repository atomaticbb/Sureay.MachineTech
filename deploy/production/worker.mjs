import { CONSENT_REQUIRED_COUNTRIES } from "../../shared/consent-region.ts";
import { adminRouter } from "../staging/admin.mjs";
import { handleCatalogDownload } from "../staging/catalog.mjs";
import { handleInquiryRequest, publicPage } from "../staging/worker.mjs";
import { handlePublicProducts } from "./products.mjs";

const securityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://googleads.g.doubleclick.net",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net",
  "connect-src 'self' https://analytics.google.com https://www.google-analytics.com https://region1.google-analytics.com https://stats.g.doubleclick.net https://www.google.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://ad.doubleclick.net",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
  "upgrade-insecure-requests",
].join("; ");

function foreignImageReferer(request, url) {
  const referer = request.headers.get("Referer");
  if (!referer) return false;
  try {
    const { hostname } = new URL(referer);
    return hostname !== url.hostname && hostname !== "sureay.com"
      && !hostname.endsWith(".sureay.com") && hostname !== "localhost";
  } catch {
    return true;
  }
}

async function route(request, env, ctx, url) {
  const { pathname, hostname } = url;
  const read = request.method === "GET" || request.method === "HEAD";
  const siteHost = hostname === "sureay.com" || hostname === "www.sureay.com";
  // www/robots.txt is served directly so crawlers also receive the canonical sitemap there.
  if (siteHost && (url.protocol === "http:" || (hostname === "www.sureay.com" && pathname !== "/robots.txt"))) {
    const canonical = new URL(url);
    canonical.protocol = "https:";
    canonical.port = "";
    if (pathname !== "/robots.txt") canonical.hostname = "sureay.com";
    return Response.redirect(canonical.toString(), 301);
  }
  if (pathname === "/api/contact") return handleInquiryRequest(request, env, ctx);
  if (pathname === "/api/catalog-download") return handleCatalogDownload(request, env, ctx);
  if (pathname.startsWith("/api/admin/") || pathname.startsWith("/api/auth/")) return adminRouter(request, env);
  if (pathname === "/api/region" || pathname === "/health" || /^\/api\/products(?:\/[^/]+)?\/?$/.test(pathname)) {
    if (!read) return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    if (pathname === "/health") return Response.json({ status: "ok", timestamp: new Date().toISOString() });
    if (pathname !== "/api/region") return handlePublicProducts(request);
    const code = request.cf?.country;
    const country = /^[A-Z]{2}$/.test(code ?? "") ? code : "XX";
    return Response.json({ country, requiresConsent: country === "XX" || CONSENT_REQUIRED_COUNTRIES.has(country) }, {
      headers: { "Cache-Control": "private, max-age=86400" },
    });
  }
  if (pathname === "/api" || pathname.startsWith("/api/")) {
    return Response.json({ success: false, message: "Unknown endpoint." }, { status: 404 });
  }
  if (read && pathname.startsWith("/images/") && foreignImageReferer(request, url)) {
    return new Response("Direct image access forbidden", { status: 403 });
  }
  return publicPage(request, env.ASSETS);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    let response;
    try {
      response = await route(request, env, ctx, url);
    } catch {
      response = Response.json({ success: false, message: "Service temporarily unavailable." }, { status: 503 });
    }
    const output = new Response(request.method === "HEAD" ? null : response.body, response);
    const headers = output.headers;
    const api = pathname === "/api" || pathname.startsWith("/api/");
    const admin = pathname === "/admin" || pathname.startsWith("/admin/");
    const health = pathname === "/health";

    if (admin || api || health || output.status >= 400) headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    else if (pathname.endsWith("/iso-9001-2015-certificate.webp")) headers.set("X-Robots-Tag", "noindex");

    if (admin || health || output.status >= 400 || (api && pathname !== "/api/region")) {
      headers.set("Cache-Control", "no-store");
    } else if (headers.get("Content-Type")?.startsWith("text/html")) {
      headers.set("Cache-Control", "no-cache, no-store, must-revalidate");
    } else if (response.ok && (pathname.startsWith("/assets/") || /\.(?:js|css|webp|avif|png|jpe?g|gif|svg|ico|woff2?|ttf|otf)$/i.test(pathname))) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }
    headers.set("Content-Security-Policy", securityPolicy);
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("Cross-Origin-Opener-Policy", "same-origin");
    headers.set("Cross-Origin-Resource-Policy", "same-origin");
    if (url.protocol === "https:") headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    return output;
  },
};
