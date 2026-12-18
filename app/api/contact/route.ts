import { formatSubmission, parseSubmission } from "@/lib/contact";
import { deliver, NotConfiguredError } from "@/lib/deliver";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (body && typeof body === "object" && (body as Record<string, unknown>).website) {
    return Response.json({ ok: true });
  }

  const submission = parseSubmission(body);
  if (!submission) return Response.json({ error: "invalid" }, { status: 400 });

  const { subject, text } = formatSubmission(submission);
  try {
    await deliver({ subject, text, replyTo: submission.email });
  } catch (err) {
    if (err instanceof NotConfiguredError) {
      return Response.json({ error: "not_configured" }, { status: 503 });
    }
    console.error("contact delivery failed", err);
    return Response.json({ error: "failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
