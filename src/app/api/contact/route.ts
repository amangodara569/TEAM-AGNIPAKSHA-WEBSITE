import { NextResponse } from "next/server";
import { Resend } from "resend";
import { withSafeHandler } from "@/lib/security/handler";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { contactSchema } from "@/lib/validation/contact";
import { parseBody } from "@/lib/validation/helpers";

// Escape HTML characters so user-submitted text cannot inject markup into the email body.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Verify Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is configured.
async function verifyTurnstileToken(token: string | undefined): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

// Send contact email via the Resend SDK when keys are configured; no-op locally/in CI otherwise.
async function sendContactEmail(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !to) return true;

  // Create the Resend client at request time using the server-only API key from env.
  const resend = new Resend(apiKey);
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeMessage = escapeHtml(payload.message).replace(/\r?\n/g, "<br />");

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: payload.email,
      subject: `Contact form: ${payload.name}`,
      text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
      html: `<p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p>${safeMessage}</p>`,
    });
    return !error;
  } catch {
    return false;
  }
}

// Validate contact submissions with Zod, byte cap, honeypot, Turnstile, rate limit, and Resend.
export const POST = withSafeHandler(async (request: Request) => {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rate = await checkRateLimit(`contact:${clientIp}`, 10, 60_000);
  if (!rate.success) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  const parsed = await parseBody(request, contactSchema, 16_384);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: parsed.error },
      { status: parsed.status }
    );
  }

  const turnstileOk = await verifyTurnstileToken(parsed.data.turnstileToken);
  if (!turnstileOk) {
    return NextResponse.json(
      { ok: false, error: "Bot verification failed." },
      { status: 400 }
    );
  }

  const delivered = await sendContactEmail(parsed.data);
  if (!delivered) {
    return NextResponse.json(
      { ok: false, error: "Could not deliver message. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
});

// Explicitly reject non-POST methods on /api/contact.
export function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } }
  );
}
