// Classify the page on which the form lives, not the buyer's landing page.
// Shared RFQ components default to "homepage_bottom" even on other pages.
export function inquiryEntry(pathname: string) {
  const path = pathname
    .replace(/^\/(en|es|fr|ru|vi|ar|pt|tr)(?=\/|$)/, "")
    .replace(/\/+$/, "");
  if (!path) return "home";
  if (path === "/contact") return "contact";
  if (path === "/products") return "products";
  if (/^\/products\/[^/]+$/.test(path)) return "product";
  if (/^\/categories\/[^/]+$/.test(path)) return "category";
  if (path === "/custom") return "custom";
  if (/^\/[a-z-]+-industry$/.test(path)) return "industry";
  if (path === "/mixer-wear-parts") return "mixers";
  if (/^\/mixer-wear-parts\/[^/]+$/.test(path)) return "mixerCategory";
  if (/^\/mixer-wear-parts\/[^/]+\/[^/]+$/.test(path)) return "mixerProduct";
  return "unknown";
}
