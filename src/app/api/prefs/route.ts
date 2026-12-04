import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  PREFS_COOKIE_NAME,
  PREFS_MAX_AGE_SECONDS,
} from "@/lib/cookies/constants";
import { prefsSchema } from "@/lib/cookies/schemas";
import { buildCookieOptions, getServerConsent } from "@/lib/cookies/server";
import { withSafeHandler } from "@/lib/security/handler";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { parseBody } from "@/lib/validation/helpers";

// Save user UI preferences only when Preferences consent has been granted.
export const POST = withSafeHandler(async (request: Request) => {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rate = await checkRateLimit(`prefs:${clientIp}`, 30, 60_000);
  if (!rate.success) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const cookieStore = await cookies();
  const consent = getServerConsent(cookieStore);
  if (!consent?.prefs) {
    return NextResponse.json(
      { ok: false, error: "Preferences consent is required." },
      { status: 403 }
    );
  }

  const parsed = await parseBody(request, prefsSchema, 1024);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: parsed.error },
      { status: parsed.status }
    );
  }

  const response = NextResponse.json(
    { ok: true, prefs: parsed.data },
    { status: 200 }
  );
  response.cookies.set(
    PREFS_COOKIE_NAME,
    JSON.stringify(parsed.data),
    buildCookieOptions(PREFS_MAX_AGE_SECONDS)
  );
  return response;
});

// Reject non-POST requests on /api/prefs.
export function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } }
  );
}
