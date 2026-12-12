import { z } from "zod";
import {
  CONSENT_VERSION,
  KNOWN_SECTIONS,
  MAX_PREFS_BYTES,
  MAX_TOP_SECTIONS,
  type KnownSectionId,
} from "@/lib/cookies/constants";
import {
  DEFAULT_PREFS,
  incrementTopSections,
  type ConsentInput,
  type SiteConsent,
  type SitePrefs,
} from "@/lib/cookies/types";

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

export { DEFAULT_PREFS, incrementTopSections, type ConsentInput, type SiteConsent, type SitePrefs };
