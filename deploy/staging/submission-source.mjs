import { inquiryEntry } from "../../shared/inquiry-entry.ts";

// Never retain a URL query, campaign parameters, userinfo or a foreign origin.
// Public Sureay routes use ASCII slugs; malformed attribution must not block a lead.
function pagePath(value, origin, allowPath) {
  // eslint-disable-next-line no-control-regex -- Reject control characters in source URLs.
  if (typeof value !== "string" || /[\u0000-\u001f\u007f\\]/.test(value)) return "";
  const bare = value.split(/[?#]/, 1)[0];
  if (!bare || bare.length > 512) return "";
  let path = bare;
  if (!allowPath || !bare.startsWith("/")) {
    if (!bare.startsWith(origin + "/")) return "";
    path = bare.slice(origin.length);
  }
  return /^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]*$/.test(path) ? path : "";
}

export const entryNames = {
  home: "首页底部询盘表单",
  contact: "联系我们表单",
  products: "产品列表页询盘表单",
  product: "产品详情页询盘表单",
  category: "产品分类页询盘表单",
  custom: "定制刀片页询盘表单",
  industry: "行业页询盘表单",
  mixers: "搅拌站配件总览页询盘表单",
  mixerCategory: "搅拌站配件分类页询盘表单",
  mixerProduct: "搅拌站配件详情页询盘表单",
  unknown: "未记录",
};

export function submissionSource(request, sourcePath, sourceEntry) {
  const { origin } = new URL(request.url);
  const path = pagePath(sourcePath, origin, true) ||
    pagePath(request.headers.get("Referer"), origin, false);
  // Do not let stale page labels or arbitrary input override the actual route.
  const entry = path ? inquiryEntry(path) : sourceEntry;
  return {
    sourcePath: path,
    sourceEntry: typeof entry === "string" && Object.hasOwn(entryNames, entry) ? entry : "unknown",
  };
}
