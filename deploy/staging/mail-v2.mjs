import logo from "./sureay-email-logo.mjs";
import { entryNames } from "./submission-source.mjs";

const site = "https://sureay.com";
const navy = "#092a51";
const blue = "#16578f";
const label = "font-size:12px;font-weight:bold;letter-spacing:1px;color:#49637d";
const paragraph = "margin:0 0 16px;font-size:16px;line-height:25px";
const logoId = "sureay-machinery-logo";

function escape(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function link(href, text) {
  return `<a href="${escape(href)}" style="color:${blue};text-decoration:underline;word-break:break-all">${escape(text)}</a>`;
}

function mailto(address) {
  return "mailto:" + encodeURIComponent(address).replace("%40", "@");
}

function layout(lang, preheader, body) {
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#eef3f8">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${escape(preheader)}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#eef3f8">
<tr><td align="center" style="padding:24px 8px">
<!--[if mso]><table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#ffffff"
  style="max-width:600px;table-layout:fixed;border-top:4px solid ${navy}">
<tr><td style="padding:28px 5%;font:16px/1.55 Arial,'Microsoft YaHei',sans-serif;color:#253c52;overflow-wrap:anywhere;word-wrap:break-word">
${body}
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
}

function heading(title) {
  return `<h1 style="margin:0 0 20px;color:${navy};font-size:24px;line-height:31px">${escape(title)}</h1>`;
}

function textRows(rows) {
  return rows.map(([key, value]) => `${key}: ${value}`).join("\n");
}

function htmlRows(rows) {
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed">
${rows.map(([key, value, href]) => `<tr>
<td valign="top" width="32%" style="padding:6px 8px 6px 0;color:#4d6479;font-size:14px;line-height:21px">${escape(key)}</td>
<td valign="top" style="padding:6px 0;font-size:15px;line-height:21px;color:${navy};overflow-wrap:anywhere;word-break:break-word">${href ? link(href, value) : escape(value)}</td>
</tr>`).join("")}</table>`;
}

function singleLine(value) {
  // eslint-disable-next-line no-control-regex -- Keep customer fields on a single line in email.
  return value?.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, " ").trim();
}

function receipt(id, fields, fileName, replyTo) {
  const name = singleLine(fields.firstName || fields.name);
  const greeting = name ? `Dear ${name},` : "Hello,";
  const product = singleLine(fields.productName);
  const quote = fields.inquiryType !== "Technical Support" &&
    /\b(?:quote|quotation|rfq|pricing|price)\b/i.test(fields.message);
  const next = quote
    ? "We will review your requirements and follow up with pricing, lead time, or any details we need to prepare your quote."
    : "Our sales team will review your inquiry and follow up with next steps.";
  const title = "Thank you for your inquiry";
  const preheader = "Your reference and contact details are inside.";
  const reply = "To add a drawing, photo, or quantity, simply reply to this email.";
  const company = "Sureay Machinery Technology Co., Ltd.";
  const address = "Bowang District, Ma'anshan, Anhui, China";
  const whatsapp = "https://wa.me/8618005550657";
  const rows = [["Reference", id]];
  if (product) rows.push(["Product", product]);
  if (fileName) rows.push(["Files received", "1"]);
  const body = `<table role="presentation" cellspacing="0" cellpadding="0" border="0" bgcolor="#ffffff">
<tr><td style="padding-bottom:26px"><img src="cid:${logoId}" width="205" alt="Sureay Machinery" style="display:block;max-width:100%;height:auto;border:0;color:${navy};font-size:20px;font-weight:bold"></td></tr></table>
${heading(title)}
<p style="${paragraph}">${escape(greeting)}</p>
<p style="${paragraph}">We have received your inquiry. ${next}</p>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f1f6fb" style="table-layout:fixed">
<tr><td style="padding:16px 18px"><div style="${label};padding-bottom:4px">YOUR INQUIRY</div>${htmlRows(rows)}</td></tr></table>
<p style="${paragraph};margin-top:20px">${reply}</p>
<p style="${paragraph}">Best regards,<br><strong style="color:${navy}">Sureay Machinery Sales Team</strong></p>
<div style="border-top:1px solid #d7e1eb;padding-top:18px;font-size:14px;line-height:23px;color:#456078">
<strong style="color:${navy}">Lynn · International Sales</strong><br>
${link(mailto(replyTo), replyTo)} &nbsp;·&nbsp; ${link(whatsapp, "WhatsApp +86 180 0555 0657")}<br>
${company}<br>${escape(address)}<br>${link(site + "/", "sureay.com")}</div>`;
  return {
    subject: "We received your inquiry | Sureay Machinery",
    html: layout("en", preheader, body),
    text: [title, greeting, "We have received your inquiry. " + next,
      "YOUR INQUIRY\n" + textRows(rows), reply, "Best regards,\nSureay Machinery Sales Team",
      ["Lynn · International Sales", replyTo, "WhatsApp: " + whatsapp, company, address, site + "/"].join("\n"),
    ].join("\n\n"),
    // The receipt embeds only the official logo, never the buyer's drawing.
    attachments: [{ filename: "sureay-machinery.png", content: logo, content_type: "image/png", content_id: logoId }],
  };
}

function internal(title, subject, rows, message) {
  const details = rows.filter(([, value]) => value);
  const note = message
    ? `<div style="margin-top:18px;padding:16px;background:#f1f6fb"><strong style="color:${navy}">客户留言</strong>
<p style="${paragraph};margin:8px 0 0">${escape(message).replace(/\r\n?|\n/g, "<br>")}</p></div>`
    : "";
  return {
    subject,
    text: title + "\n\n" + textRows(details) + (message ? "\n\n客户留言\n" + message : ""),
    html: layout("zh-CN", title, heading(title) + htmlRows(details) + note),
  };
}

function sourceRow(key, path) {
  return path ? [key, site + path, site + path] : [key, "未记录"];
}

export function catalogNotice(email, sourcePath, productId) {
  return internal("图册下载申请", `[图册下载申请] ${email}`, [
    ["客户邮箱", email, mailto(email)],
    sourceRow("下载发起页", sourcePath),
    ["关联产品", singleLine(productId)],
  ]);
}

// Keep v2 stable for retries under the same Resend idempotency key.
export function inquiryV2(kind, id, fields, fileName, replyTo) {
  if (kind === "receipt") return receipt(id, fields, fileName, replyTo);
  return internal("新网站询盘", `[新询盘] ${fields.email} | ${id}`, [
    ["客户邮箱", fields.email, mailto(fields.email)],
    ["提交入口", entryNames[fields.sourceEntry]],
    sourceRow("提交页面", fields.sourcePath),
    ["姓名", singleLine(fields.name)],
    ["公司", singleLine(fields.company)],
    ["电话", singleLine(fields.phone)],
    ["询盘类型", singleLine(fields.inquiryType)],
    ["产品", singleLine(fields.productName)],
    ["附件", fileName || "无"],
    ["询盘编号", id],
  ], fields.message);
}
