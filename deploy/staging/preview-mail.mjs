// Local-only design preview: fixed examples, no credentials, mail transport or DB.
// Run: node deploy/staging/preview-mail.mjs
import { createServer } from "node:http";
import { catalogNotice, inquiryV2 } from "./mail-v2.mjs";

const example = {
  email: "alex@example.invalid",
  firstName: "Alex",
  name: "Alex Taylor",
  company: "Sample Converting Ltd.",
  phone: "+1 202 555 0147",
  inquiryType: "Industrial Blade",
  productName: "Single Shaft Shredder Blades",
  sourcePath: "/products/single-shaft",
  sourceEntry: "product",
  message: "Could you quote 40 replacement blades to the attached drawing?\nPlease include lead time and shipping options.",
};
const inquiry = (kind) => inquiryV2(kind, "9ef31943-b167-469b-af47-c88f3726a7e9", example, "drawing.pdf", "lynn@sureay.com");
const examples = new Map([
  ["/receipt", ["客户英文回执", inquiry("receipt")]],
  ["/catalog", ["内部 · 图册申请", catalogNotice(example.email, "/products", "")]],
  ["/sales", ["内部 · 询盘通知", inquiry("sales")]],
]);

const port = 43871;
createServer((request, response) => {
  response.setHeader("Content-Security-Policy", "default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "GET" || request.headers.host !== `127.0.0.1:${port}`) {
    response.writeHead(403).end();
    return;
  }
  const path = request.url === "/" ? "/receipt" : request.url;
  if (!examples.has(path)) {
    response.writeHead(404).end();
    return;
  }
  const [, mail] = examples.get(path);
  const tabs = [...examples.entries()].map(([url, [label]]) =>
    `<a href="${url}" style="display:inline-block;padding:10px 15px;margin:2px;text-decoration:none;${path === url ? "background:#092a51;color:white" : "color:#16578f"}">${label}</a>`
  ).join("");
  const header = `<header style="text-align:center;padding:16px 8px;background:white;font:15px/1.6 Arial,sans-serif">
  <nav>${tabs}</nav><div style="margin-top:12px;color:#475569">本地样例 · 不发送邮件</div>
  <strong style="color:#092a51;overflow-wrap:anywhere">${mail.subject}</strong></header>`;
  let html = mail.html.replace("</head>", "<title>Sureay · 邮件预览</title></head>")
    .replace("</div>", "</div>" + header);
  for (const file of mail.attachments ?? []) {
    html = html.replace("cid:" + file.content_id, "data:image/png;base64," + file.content);
  }
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(html);
}).listen(port, "127.0.0.1");
