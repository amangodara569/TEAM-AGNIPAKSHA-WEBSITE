import {
  CONSENT_COOKIE_NAME,
  PREFS_COOKIE_NAME,
} from "@/lib/cookies/constants";
import {
  consentSchema,
  DEFAULT_PREFS,
  prefsSchema,
  type ConsentInput,
  type SiteConsent,
  type SitePrefs,
} from "@/lib/cookies/schemas";

// Read a single non-HttpOnly cookie value from document.cookie safely.
function readBrowserCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

// Check browser GPC/DNT signals before sending analytics.
export function isBrowserPrivacyEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || navigator.doNotTrack === "1";
}

// Read and validate site_consent on the client.
export function getClientConsent(): SiteConsent | null {
  const raw = readBrowserCookie(CONSENT_COOKIE_NAME);
  if (!raw) return null;
  try {
    const parsed = consentSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

// Read and validate site_prefs on the client.
export function getClientPrefs(): SitePrefs {
  const raw = readBrowserCookie(PREFS_COOKIE_NAME);
  if (!raw) return DEFAULT_PREFS;
  try {
    const parsed = prefsSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : DEFAULT_PREFS;
  } catch {
    return DEFAULT_PREFS;
  }
}

// Persist consent choices via the validated server route so cookie flags are set cleanly.
export async function setClientConsent(input: ConsentInput): Promise<SiteConsent | null> {
  const res = await fetch("/api/consent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { ok: boolean; consent?: SiteConsent };
  return data.ok ? (data.consent ?? null) : null;
}

// Persist preferences via the validated server route (only succeeds when prefs consent is granted).
export async function setClientPrefs(prefs: SitePrefs): Promise<SitePrefs | null> {
  const res = await fetch("/api/prefs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(prefs),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { ok: boolean; prefs?: SitePrefs };
  return data.ok ? (data.prefs ?? null) : null;
}
