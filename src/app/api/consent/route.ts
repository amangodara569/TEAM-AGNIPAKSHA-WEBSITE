import { NextResponse } from "next/server";
import {
  CONSENT_COOKIE_NAME,
  CONSENT_MAX_AGE_SECONDS,
  CONSENT_VERSION,
  PREFS_COOKIE_NAME,
} from "@/lib/cookies/constants";
import { consentInputSchema, type SiteConsent } from "@/lib/cookies/schemas";
import { buildCookieOptions } from "@/lib/cookies/server";
import { withSafeHandler } from "@/lib/security/handler";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { parseBody } from "@/lib/validation/helpers";

// Save the visitor's cookie consent choices and clear preferences if withdrawn.
export const POST = withSafeHandler(async (request: Request) => {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rate = await checkRateLimit(`consent:${clientIp}`, 30, 60_000);
  if (!rate.success) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const parsed = await parseBody(request, consentInputSchema, 2048);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: parsed.error },
      { status: parsed.status }
    );
  }

  const consent: SiteConsent = {
    v: CONSENT_VERSION,
    prefs: parsed.data.prefs,
    analytics: parsed.data.analytics,
    ts: Date.now(),
  };

  const response = NextResponse.json({ ok: true, consent }, { status: 200 });
  response.cookies.set(
    CONSENT_COOKIE_NAME,
    JSON.stringify(consent),
    buildCookieOptions(CONSENT_MAX_AGE_SECONDS)
  );

  // Immediately delete site_prefs when preferences consent is withdrawn or rejected.
  if (!consent.prefs) {
    response.cookies.set(PREFS_COOKIE_NAME, "", buildCookieOptions(0));
  }

  return response;
});

// Reject non-POST requests on /api/consent.
export function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } }
  );
}
