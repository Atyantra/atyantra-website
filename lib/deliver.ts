// Sends one contact-flow submission to the inbox.
//
// TODO(launch): wire the email provider once it is provisioned through the
// Vercel Marketplace (`vercel integration discover --category messaging`).
// Until then this reports "not configured" and the form shows the visitor a
// pre-filled email link instead, so no submission is ever silently dropped.

export const CONTACT_INBOX = process.env.CONTACT_INBOX ?? "sales@atyantra.io";

export class NotConfiguredError extends Error {
  constructor() {
    super("Email delivery is not configured");
  }
}

export async function deliver(mail: { subject: string; text: string; replyTo: string }) {
  void mail;
  throw new NotConfiguredError();
}
