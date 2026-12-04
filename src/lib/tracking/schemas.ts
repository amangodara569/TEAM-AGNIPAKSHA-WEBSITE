import { z } from "zod";
import {
  KNOWN_ROUTES,
  KNOWN_SECTIONS,
  type KnownRoute,
  type KnownSectionId,
} from "@/lib/cookies/constants";

export const MAX_TRACK_EVENTS = 20;
export const MAX_DWELL_MS = 60_000;
export const MAX_TRACK_BYTES = 2048;

const routeSchema = z.enum(KNOWN_ROUTES as unknown as [KnownRoute, ...KnownRoute[]]);
const sectionSchema = z.enum(
  KNOWN_SECTIONS as [KnownSectionId, ...KnownSectionId[]]
);

// Single anonymous section-visit event with strict route, section, and dwell caps.
export const trackEventSchema = z
  .object({
    route: routeSchema,
    section: sectionSchema,
    views: z.number().int().min(0).max(1),
    dwellMs: z.number().int().min(0).max(MAX_DWELL_MS),
  })
  .strict();

// Batched payload accepted by POST /api/track (max 20 events).
export const trackBatchSchema = z
  .object({
    events: z.array(trackEventSchema).min(1).max(MAX_TRACK_EVENTS),
  })
  .strict();

export type TrackEvent = z.infer<typeof trackEventSchema>;
export type TrackBatch = z.infer<typeof trackBatchSchema>;
