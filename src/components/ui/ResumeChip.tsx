"use client";

import { ArrowRight } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import {
  KNOWN_SECTION_LABELS,
  REMOVED_SECTIONS,
} from "@/lib/cookies/constants";

// Subtle home shortcut allowing returning consented visitors to jump back to their last section.
export function ResumeChip() {
  const { consent, prefs, shouldReduceMotion } = usePreferences();

  if (!consent?.prefs || !prefs.lastSection || prefs.lastSection === "top") {
    return null;
  }

  const sectionId = prefs.lastSection;
  if (REMOVED_SECTIONS.has(sectionId)) return null;
  const label = KNOWN_SECTION_LABELS[sectionId];
  if (!label) return null;

  const handleResume = () => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    // Neutral hover border instead of orange border (was hover:border-accent)
    <button
      type="button"
      onClick={handleResume}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs uppercase tracking-widest text-text transition-colors hover:border-text hover:text-accent"
    >
      <span>{`Continue: ${label}`}</span>
      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
    </button>
  );
}
