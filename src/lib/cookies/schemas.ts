import { z } from "zod";
import {
  CONSENT_VERSION,
  KNOWN_SECTIONS,
  MAX_PREFS_BYTES,
  MAX_TOP_SECTIONS,
  type KnownSectionId,
} from "@/lib/cookies/constants";

const sectionIdSchema = z.enum(KNOWN_SECTIONS as [KnownSectionId, ...KnownSectionId[]]);

// Stored shape of the Necessary site_consent cookie.
export const consentSchema = z
  .object({
    v: z.literal(CONSENT_VERSION),
    prefs: z.boolean(),
    analytics: z.boolean(),
    ts: z.number().int().nonnegative(),
  })
  .strict();

// Request payload accepted by POST /api/consent.
export const consentInputSchema = z
  .object({
    prefs: z.boolean(),
    analytics: z.boolean(),
  })
  .strict();

export type SiteConsent = z.infer<typeof consentSchema>;
export type ConsentInput = z.infer<typeof consentInputSchema>;

const knownSectionSet = new Set<string>(KNOWN_SECTIONS);

// Stored shape of the optional site_prefs cookie (capped to 6 top sections and ~500 bytes).
export const prefsSchema = z
  .object({
    motion: z.enum(["auto", "reduced"]).default("auto"),
    slideshowAutoplay: z.boolean().default(true),
    lastSection: sectionIdSchema.optional(),
    topSections: z
      .record(z.string(), z.number().int().min(1).max(10_000))
      .refine(
        (obj) =>
          Object.keys(obj).length <= MAX_TOP_SECTIONS &&
          Object.keys(obj).every((k) => knownSectionSet.has(k)),
        {
          message: "Invalid or too many tracked sections.",
        }
      )
      .default({}),
  })
  .strict()
  .refine(
    (val) => new TextEncoder().encode(JSON.stringify(val)).length <= MAX_PREFS_BYTES,
    { message: "Preferences cookie exceeds size limit." }
  );

export type SitePrefs = z.infer<typeof prefsSchema>;

export const DEFAULT_PREFS: SitePrefs = {
  motion: "auto",
  slideshowAutoplay: true,
  topSections: {},
};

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
