import {
  CONSENT_VERSION,
  KNOWN_SECTIONS,
  MAX_TOP_SECTIONS,
  type KnownSectionId,
} from "@/lib/cookies/constants";

// Stored shape of the Necessary site_consent cookie.
export interface SiteConsent {
  v: typeof CONSENT_VERSION;
  prefs: boolean;
  analytics: boolean;
  ts: number;
}

// Payload sent to POST /api/consent when the visitor saves choices.
export interface ConsentInput {
  prefs: boolean;
  analytics: boolean;
}

// Stored shape of the optional site_prefs cookie.
export interface SitePrefs {
  motion: "auto" | "reduced";
  slideshowAutoplay: boolean;
  lastSection?: KnownSectionId;
  topSections: Partial<Record<KnownSectionId, number>>;
}

// Default preferences used when no cookie is saved yet.
export const DEFAULT_PREFS: SitePrefs = {
  motion: "auto",
  slideshowAutoplay: true,
  topSections: {},
};

const knownSectionSet = new Set<string>(KNOWN_SECTIONS);

// Increment a section's visit count and keep only the top 6 most-visited sections.
export function incrementTopSections(
  current: Partial<Record<KnownSectionId, number>>,
  sectionId: KnownSectionId
): Partial<Record<KnownSectionId, number>> {
  const next: Partial<Record<KnownSectionId, number>> = {
    ...current,
    [sectionId]: Math.min(10_000, (current[sectionId] ?? 0) + 1),
  };

  const sorted = Object.entries(next)
    .sort(([, a], [, b]) => (b ?? 0) - (a ?? 0))
    .slice(0, MAX_TOP_SECTIONS);

  return Object.fromEntries(sorted) as Partial<Record<KnownSectionId, number>>;
}

// Lightweight client parser for site_consent so browser code avoids importing Zod.
export function parseClientConsent(raw: string): SiteConsent | null {
  try {
    const data = JSON.parse(raw) as Partial<SiteConsent> | null;
    if (
      !data ||
      data.v !== CONSENT_VERSION ||
      typeof data.prefs !== "boolean" ||
      typeof data.analytics !== "boolean" ||
      typeof data.ts !== "number" ||
      data.ts < 0
    ) {
      return null;
    }
    return {
      v: CONSENT_VERSION,
      prefs: data.prefs,
      analytics: data.analytics,
      ts: data.ts,
    };
  } catch {
    return null;
  }
}

// Lightweight client parser for site_prefs so browser code avoids importing Zod.
export function parseClientPrefs(raw: string): SitePrefs {
  try {
    const data = JSON.parse(raw) as Partial<SitePrefs> | null;
    if (!data || typeof data !== "object") return DEFAULT_PREFS;
    const motion = data.motion === "reduced" ? "reduced" : "auto";
    const slideshowAutoplay =
      typeof data.slideshowAutoplay === "boolean"
        ? data.slideshowAutoplay
        : true;
    const lastSection =
      typeof data.lastSection === "string" && knownSectionSet.has(data.lastSection)
        ? (data.lastSection as KnownSectionId)
        : undefined;
    return {
      motion,
      slideshowAutoplay,
      lastSection,
      topSections:
        data.topSections && typeof data.topSections === "object"
          ? data.topSections
          : {},
    };
  } catch {
    return DEFAULT_PREFS;
  }
}
