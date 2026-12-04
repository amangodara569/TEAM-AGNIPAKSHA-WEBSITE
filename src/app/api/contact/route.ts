import { NextResponse } from "next/server";
import { withSafeHandler } from "@/lib/security/handler";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { contactSchema } from "@/lib/validation/contact";
import { parseBody } from "@/lib/validation/helpers";

// Validate contact submissions with Zod, byte cap, honeypot, and rate limiting.
export const POST = withSafeHandler(async (request: Request) => {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rate = await checkRateLimit(`contact:${clientIp}`, 10, 60_000);
  if (!rate.success) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const parsed = await parseBody(request, contactSchema, 16_384);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: parsed.error },
      { status: parsed.status }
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
