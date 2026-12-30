// Single source of truth for cookie names, versions, lifetimes, and allow-lists.
export const CONSENT_COOKIE_NAME = "site_consent";
export const PREFS_COOKIE_NAME = "site_prefs";
export const CONSENT_VERSION = 1;

// Lifetimes in seconds (180 days for consent, 365 days for preferences).
export const CONSENT_MAX_AGE_SECONDS = 180 * 24 * 60 * 60;
export const PREFS_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

// Keep site_prefs compact so cookie headers stay small.
export const MAX_PREFS_BYTES = 500;
export const MAX_TOP_SECTIONS = 6;

// Allow-listed public routes accepted by section tracking.
export const KNOWN_ROUTES = [
  "/",
  "/blog",
  "/contact",
  "/members",
  "/projects",
  "/projects/engines",
  "/projects/motors",
  "/projects/payload",
  "/sponsors",
  "/privacy",
  "/cookies",
] as const;

export type KnownRoute = (typeof KNOWN_ROUTES)[number];

// Allow-listed section IDs mapped to readable labels for the Resume shortcut.
export const KNOWN_SECTION_LABELS = {
  top: "Hero",
  mission: "Mission & Vision",
  journal: "Journal",
  log: "Mission Log",
  engines: "Engine Showcase",
  subsystems: "Subsystems",
  sponsors: "Sponsor Pitch",
  outreach: "Outreach",
  about: "About & FAQ",
  cta: "Get in Touch",
} as const;

// Sections taken off the home page. Their IDs stay valid so older cookies still parse.
export const REMOVED_SECTIONS: ReadonlySet<string> = new Set([
  "journal",
  "subsystems",
]);

export type KnownSectionId = keyof typeof KNOWN_SECTION_LABELS;

export const KNOWN_SECTIONS = Object.keys(
  KNOWN_SECTION_LABELS
) as readonly KnownSectionId[];
