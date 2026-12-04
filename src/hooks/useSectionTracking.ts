"use client";

import { useEffect } from "react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { isBrowserPrivacyEnabled } from "@/lib/cookies/client";
import {
  KNOWN_SECTIONS,
  type KnownRoute,
  type KnownSectionId,
} from "@/lib/cookies/constants";
import { MAX_DWELL_MS, type TrackEvent } from "@/lib/tracking/schemas";

const VIEW_THRESHOLD_MS = 1000;
const KNOWN_SECTION_SET = new Set<string>(KNOWN_SECTIONS);

// Observe <section id="..."> elements, record viewed sections after 1s, and flush on leave.
export function useSectionTracking(routeName: KnownRoute): void {
  const { consent, recordSectionVisit } = usePreferences();

  useEffect(() => {
    const analyticsEnabled =
      Boolean(consent?.analytics) && !isBrowserPrivacyEnabled();
    const prefsEnabled = Boolean(consent?.prefs);
    if (!analyticsEnabled && !prefsEnabled) return;

    const viewed = new Set<KnownSectionId>();
    const visibleSince = new Map<KnownSectionId, number>();
    const dwellTotals = new Map<KnownSectionId, number>();
    const viewTimers = new Map<KnownSectionId, ReturnType<typeof setTimeout>>();

    const flush = () => {
      const now = Date.now();
      for (const [id, startedAt] of visibleSince.entries()) {
        const added = Math.min(MAX_DWELL_MS, now - startedAt);
        const total = Math.min(
          MAX_DWELL_MS,
          (dwellTotals.get(id) ?? 0) + added
        );
        dwellTotals.set(id, total);
        visibleSince.set(id, now);
      }

      if (!analyticsEnabled || viewed.size === 0) return;

      const events: TrackEvent[] = Array.from(viewed).map((section) => ({
        route: routeName,
        section,
        views: 1,
        dwellMs: Math.min(MAX_DWELL_MS, dwellTotals.get(section) ?? 0),
      }));

      const payload = JSON.stringify({ events });
      if (typeof navigator !== "undefined" && navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/track", blob);
      } else {
        void fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        });
      }
      viewed.clear();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const now = Date.now();
        for (const entry of entries) {
          const id = entry.target.id;
          if (!KNOWN_SECTION_SET.has(id)) continue;
          const sectionId = id as KnownSectionId;

          if (entry.isIntersecting) {
            visibleSince.set(sectionId, now);
            if (!viewed.has(sectionId) && !viewTimers.has(sectionId)) {
              // Only count a section as viewed after 1 second continuously on screen.
              const timer = setTimeout(() => {
                viewed.add(sectionId);
                viewTimers.delete(sectionId);
                if (prefsEnabled) {
                  void recordSectionVisit(sectionId);
                }
              }, VIEW_THRESHOLD_MS);
              viewTimers.set(sectionId, timer);
            }
          } else {
            const pending = viewTimers.get(sectionId);
            if (pending) {
              clearTimeout(pending);
              viewTimers.delete(sectionId);
            }
            const startedAt = visibleSince.get(sectionId);
            if (startedAt !== undefined) {
              const added = Math.min(MAX_DWELL_MS, now - startedAt);
              dwellTotals.set(
                sectionId,
                Math.min(MAX_DWELL_MS, (dwellTotals.get(sectionId) ?? 0) + added)
              );
              visibleSince.delete(sectionId);
            }
          }
        }
      },
      { threshold: 0.5 }
    );

    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    sections.forEach((el) => observer.observe(el));

    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
    };

    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      for (const timer of viewTimers.values()) clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [consent?.analytics, consent?.prefs, recordSectionVisit, routeName]);
}
