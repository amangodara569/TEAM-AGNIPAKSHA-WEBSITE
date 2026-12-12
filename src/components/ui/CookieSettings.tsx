"use client";

import { usePreferences } from "@/components/providers/PreferencesProvider";
import { CookieSettingsDialog } from "@/components/ui/CookieSettingsDialog";

// Accessible cookie consent and UI preferences modal wrapper (mounts dialog only when open)
export function CookieSettings() {
  const { consent, settingsOpen } = usePreferences();
  if (!settingsOpen) return null;
  return <CookieSettingsDialog key={consent?.ts ?? 0} />;
}
