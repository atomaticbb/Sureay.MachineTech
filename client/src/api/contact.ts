import { inquiryEntry } from "@shared/inquiry-entry";
import type { ContactFormData, ContactSubmissionResponse } from "@shared/types";

function hex(bytes: ArrayBuffer) {
  return Array.from(new Uint8Array(bytes), b =>
    b.toString(16).padStart(2, "0")
  ).join("");
}

export function createInquirySubmission() {
  let pending: { draft: string; file: File | null; key: string } | undefined;

  return async (fields: ContactFormData, file: File | null) => {
    const body = new FormData();
    const entries = Object.entries(fields)
      .filter(([, value]) => typeof value === "string" && value.trim() !== "")
      .map(([name, value]) => [name, value.trim()] as const)
      .sort(([a], [b]) => a.localeCompare(b));
    for (const [name, value] of entries) body.append(name, value);
    // Source metadata is not part of the existing retry digest.
    body.set("sourcePath", location.pathname);
    body.set("sourceEntry", inquiryEntry(location.pathname));
    if (file) body.append("attachment", file, file.name);

    const draft = JSON.stringify([location.pathname, entries, file?.name]);
    if (!pending || pending.draft !== draft || pending.file !== file) {
      pending = {
        draft,
        file,
        key: hex(crypto.getRandomValues(new Uint8Array(16)).buffer),
      };
    }
    const attempt = pending;
    let storageKey: string | undefined;
    if (crypto.subtle) {
      // A tab can recover an unacknowledged submission after a reload. Store
      // only its digest and random key, never the message, email or drawing.
      const content = new Blob(file ? [draft, "\n", file] : [draft]);
      const hash = await crypto.subtle.digest(
        "SHA-256",
        await content.arrayBuffer()
      );
      storageKey = "sureay:inquiry:" + hex(hash);
      try {
        attempt.key = sessionStorage.getItem(storageKey) || attempt.key;
        sessionStorage.setItem(storageKey, attempt.key);
      } catch {
        // Storage can be unavailable in privacy mode; the form retains its key.
      }
    }

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Idempotency-Key": attempt.key },
      body,
    });
    const data: ContactSubmissionResponse | null = await response
      .json()
      .catch(() => null);
    if (!response.ok || data?.success !== true || !data.data?.contactId) {
      const messages = data?.errors
        ?.map(error => error.message)
        .filter(Boolean);
      throw new Error(messages?.join(" ") || data?.message || "");
    }
    pending = undefined;
    if (storageKey) {
      try {
        sessionStorage.removeItem(storageKey);
      } catch {
        // A storage policy change must not turn a saved inquiry into an error.
      }
    }
    return data;
  };
}

const submitWithoutFile = createInquirySubmission();

export function submitContactForm(data: ContactFormData) {
  return submitWithoutFile(data, null);
}
