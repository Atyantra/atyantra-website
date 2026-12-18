import { describe, expect, it } from "vitest";
import { formatSubmission, isEmail, parseSubmission, topics } from "@/lib/contact";
import { POST } from "@/app/api/contact/route";

const smb = {
  topic: "early-smb",
  answers: { size: ["Up to 25"], role: ["Office owner"], pain: ["Wi-Fi", "Printers"] },
  email: "owner@example.com",
};

describe("contact validation", () => {
  it("accepts a complete click-only submission", () => {
    expect(parseSubmission(smb)).toEqual({ ...smb, message: undefined });
  });

  it("rejects unknown topics, bad emails, missing or off-list answers", () => {
    expect(parseSubmission({ ...smb, topic: "nope" })).toBeNull();
    expect(parseSubmission({ ...smb, email: "not-an-email" })).toBeNull();
    expect(parseSubmission({ ...smb, answers: { size: ["Up to 25"] } })).toBeNull();
    expect(parseSubmission({ ...smb, answers: { ...smb.answers, size: ["Typed text"] } })).toBeNull();
    expect(
      parseSubmission({ ...smb, answers: { ...smb.answers, size: ["Up to 25", "25 to 100"] } }),
    ).toBeNull();
  });

  it("trims and caps the optional message", () => {
    const s = parseSubmission({ ...smb, message: `  ${"x".repeat(5000)}  ` })!;
    expect(s.message!.length).toBe(1500);
  });

  it("every topic has at least one question with options", () => {
    for (const t of topics) {
      expect(t.questions.length).toBeGreaterThan(0);
      for (const q of t.questions) expect(q.options.length).toBeGreaterThan(1);
    }
  });

  it("formats an email with every answer", () => {
    const { subject, text } = formatSubmission(parseSubmission(smb)!);
    expect(subject).toContain("Early access");
    expect(text).toContain("Wi-Fi, Printers");
    expect(text).toContain("owner@example.com");
  });

  it("isEmail", () => {
    expect(isEmail("a@b.co")).toBe(true);
    expect(isEmail("a@b")).toBe(false);
  });
});

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

describe("POST /api/contact", () => {
  it("400 on invalid input", async () => {
    expect((await post("{bad json")).status).toBe(400);
    expect((await post({ topic: "early-smb" })).status).toBe(400);
  });

  it("503 while email delivery is not configured, so the page can offer the email fallback", async () => {
    const res = await post(smb);
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ error: "not_configured" });
  });

  it("silently accepts honeypot submissions", async () => {
    const res = await post({ ...smb, website: "spam" });
    expect(res.status).toBe(200);
  });
});
