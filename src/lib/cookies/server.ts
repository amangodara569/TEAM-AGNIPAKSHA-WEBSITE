import type { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import type { ReadonlyHeaders } from "next/dist/server/web/spec-extension/adapters/headers";
import {
  CONSENT_COOKIE_NAME,
  PREFS_COOKIE_NAME,
} from "@/lib/cookies/constants";
import {
  consentSchema,
  DEFAULT_PREFS,
  prefsSchema,
  type SiteConsent,
  type SitePrefs,
} from "@/lib/cookies/schemas";

// Detect Global Privacy Control (Sec-GPC: 1) or Do Not Track (DNT: 1) headers.
export function hasGpcOrDnt(headerList: Pick<ReadonlyHeaders, "get">): boolean {
  return headerList.get("sec-gpc") === "1" || headerList.get("dnt") === "1";
}

// Safely parse the site_consent cookie on the server; returns null if missing or outdated.
export function getServerConsent(
  cookieStore: Pick<ReadonlyRequestCookies, "get">
): SiteConsent | null {
  const raw = cookieStore.get(CONSENT_COOKIE_NAME)?.value;
  if (!raw) return null;

  try {
    const parsed = consentSchema.safeParse(JSON.parse(decodeURIComponent(raw)));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

// Safely parse the site_prefs cookie on the server; returns defaults if missing or invalid.
export function getServerPrefs(
  cookieStore: Pick<ReadonlyRequestCookies, "get">
): SitePrefs {
  const raw = cookieStore.get(PREFS_COOKIE_NAME)?.value;
  if (!raw) return DEFAULT_PREFS;

  try {
    const parsed = prefsSchema.safeParse(JSON.parse(decodeURIComponent(raw)));
    return parsed.success ? parsed.data : DEFAULT_PREFS;
  } catch {
    return DEFAULT_PREFS;
  }
}

// Standard hardened cookie attributes shared by /api/consent and /api/prefs.
export function buildCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}
