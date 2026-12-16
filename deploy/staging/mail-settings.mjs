// eslint-disable-next-line no-control-regex -- Reject control characters in mailbox settings.
const controls = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u;
const localPart = /^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+$/i;
const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

export function isMailbox(value) {
  if (typeof value !== "string" || value.length > 254 || controls.test(value)) return false;
  const [local, domain, ...extra] = value.split("@");
  if (!local || !domain || extra.length || local.length > 64 || !localPart.test(local) ||
      local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  const labels = domain.split(".");
  return labels.length > 1 && labels.every(label => domainLabel.test(label));
}

// Resend accepts either a mailbox or a display name followed by a mailbox.
export function isSender(value) {
  if (typeof value !== "string" || controls.test(value)) return false;
  if (isMailbox(value)) return true;
  const named = /^(?:"[^"\\]+"|[^<>,;:@"\\]+) <([^<>]+)>$/.exec(value);
  return Boolean(named && value.trimStart() === value && isMailbox(named[1]));
}

export function inquiryMailSettings(env) {
  const mode = env.INQUIRY_MAIL_MODE ?? "staging";
  if (mode !== "staging" && mode !== "production") return null;
  const raw = env.INQUIRY_SALES_RECIPIENTS;
  if (typeof raw !== "string" || controls.test(raw)) return null;
  const addresses = raw.split(",").map(part => part.trim());
  if (!addresses.every(isMailbox)) return null;
  if (mode === "staging") {
    return addresses.length === 1
      ? { production: false, recipients: [addresses[0].toLowerCase()], replyTo: null }
      : null;
  }
  const replyTo = env.INQUIRY_REPLY_TO;
  if (!isMailbox(replyTo)) return null;
  const seen = new Set();
  const recipients = addresses.filter(address => {
    const key = address.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return { production: true, recipients, replyTo };
}

export function inquirySubmitterAllowed(settings, email) {
  return Boolean(settings && isMailbox(email) &&
    (settings.production || settings.recipients[0] === email.toLowerCase()));
}
