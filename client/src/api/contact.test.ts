import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createInquirySubmission } from "./contact";

const fields = { email: "buyer@example.com", message: "Replacement blade" };
const saved = () =>
  Response.json({
    success: true,
    message: "Inquiry saved",
    data: {
      contactId: "inquiry-1",
      emailSent: false,
      deliveryStatus: "queued",
    },
  });

describe("inquiry retry keys", () => {
  const storage = new Map<string, string>();
  const post = vi.fn<typeof fetch>();
  const key = (index: number) =>
    new Headers(post.mock.calls[index][1]?.headers).get("Idempotency-Key");

  beforeEach(() => {
    post.mockReset();
    storage.clear();
    vi.stubGlobal("fetch", post);
    vi.stubGlobal("location", { pathname: "/contact" });
    vi.stubGlobal("sessionStorage", {
      getItem: (name: string) => storage.get(name) ?? null,
      setItem: (name: string, value: string) => storage.set(name, value),
      removeItem: (name: string) => storage.delete(name),
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("restores an unacknowledged multipart inquiry after reload and starts a new one after success", async () => {
    post
      .mockRejectedValueOnce(new Error("Connection lost"))
      .mockResolvedValueOnce(saved())
      .mockResolvedValueOnce(saved());
    const drawing = () => new File(["%PDF-1.4"], "drawing.pdf");
    await expect(createInquirySubmission()(fields, drawing())).rejects.toThrow(
      "Connection lost"
    );
    expect([...storage.keys(), ...storage.values()].join()).not.toMatch(
      /buyer|blade|drawing|PDF/i
    );
    const submit = createInquirySubmission();
    await expect(submit(fields, drawing())).resolves.toMatchObject({
      data: { deliveryStatus: "queued" },
    });
    expect(key(0)).toBeTruthy();
    expect(key(1)).toBe(key(0));
    expect(storage.size).toBe(0);
    await submit(fields, drawing());
    expect(key(2)).not.toBe(key(0));
    const body = post.mock.calls[2][1]?.body as FormData;
    expect(body.get("email")).toBe(fields.email);
    expect(body.get("sourcePath")).toBe("/contact");
    expect(body.get("sourceEntry")).toBe("contact");
    expect((body.get("attachment") as File).name).toBe("drawing.pdf");
  });

  it("changes the key for edits, including same-name, same-size replacement files", async () => {
    post.mockRejectedValue(new Error("Offline"));
    const submit = createInquirySubmission();
    for (const [message, bytes] of [
      ["first", "123"],
      ["edited", "123"],
      ["edited", "456"],
    ]) {
      const file = new File([bytes], "drawing.pdf", { lastModified: 0 });
      await expect(submit({ ...fields, message }, file)).rejects.toThrow(
        "Offline"
      );
    }
    expect(new Set([key(0), key(1), key(2)]).size).toBe(3);
  });

  it("retains the in-memory key without storage when the response fails validation", async () => {
    vi.stubGlobal("sessionStorage", undefined);
    post
      .mockResolvedValueOnce(new Response("<html>proxy error</html>"))
      .mockResolvedValueOnce(
        Response.json(
          { success: false, errors: [{ message: "Check the email" }] },
          { status: 400 }
        )
      )
      .mockResolvedValueOnce(saved());
    const submit = createInquirySubmission();
    await expect(submit(fields, null)).rejects.toThrow();
    await expect(submit(fields, null)).rejects.toThrow("Check the email");
    await expect(submit(fields, null)).resolves.toMatchObject({
      success: true,
    });
    expect([key(1), key(2)]).toEqual([key(0), key(0)]);
  });
});
