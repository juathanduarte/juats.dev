/**
 * Vercel Function: POST /api/contact
 *
 * Sends the contact form to the site owner's inbox through Resend.
 * Required environment variables (set them in Vercel, never in the repo):
 *   RESEND_API_KEY      Resend API key
 *   CONTACT_TO_EMAIL    Inbox that receives the messages
 * Optional:
 *   CONTACT_FROM_EMAIL  Sender, e.g. "juats.dev <contato@juats.dev>".
 *                       Defaults to Resend's test sender, which only
 *                       delivers to the Resend account's own address.
 */

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot: real people leave it empty
}

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status });

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL || "juats.dev <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL missing");
    return json(500, { error: "not_configured" });
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return json(400, { error: "invalid_body" });
  }

  // Bots fill every field; pretend it worked and send nothing.
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return json(200, { ok: true });
  }

  const name = clean(payload.name, LIMITS.name);
  const email = clean(payload.email, LIMITS.email);
  const subject = clean(payload.subject, LIMITS.subject);
  const message = clean(payload.message, LIMITS.message);

  if (!name || !subject || !message || !EMAIL_RE.test(email)) {
    return json(400, { error: "invalid_fields" });
  }

  const html = `
    <p><strong>Nome:</strong> ${escapeHtml(name)}</p>
    <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
    <p><strong>Assunto:</strong> ${escapeHtml(subject)}</p>
    <hr />
    <p style="white-space: pre-wrap">${escapeHtml(message)}</p>
  `;
  const text = `Nome: ${name}\nE-mail: ${email}\nAssunto: ${subject}\n\n${message}`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `[juats.dev] ${subject}`.replace(/[\r\n]+/g, " "),
      html,
      text,
    }),
  });

  if (!response.ok) {
    console.error(
      "Contact form: Resend error",
      response.status,
      await response.text()
    );
    return json(502, { error: "send_failed" });
  }

  return json(200, { ok: true });
}
