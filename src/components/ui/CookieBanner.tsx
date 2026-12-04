"use client";

import Link from "next/link";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { Button } from "@/components/ui/Button";

// Bottom consent banner with equal-weight Accept, Reject, and Customize actions.
export function CookieBanner() {
  const { showBanner, acceptAll, rejectAll, openSettings } = usePreferences();

  if (!showBanner) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-bg/95 px-5 py-4 backdrop-blur-md md:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-xs leading-relaxed text-muted md:text-sm">
          We use necessary cookies to remember your choice and optional cookies
          for UI preferences and anonymous section counts.{" "}
          <Link href="/cookies" className="underline text-text hover:text-accent">
            Cookie Policy
          </Link>
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="secondary" size="sm" onClick={() => void acceptAll()}>
            Accept all
          </Button>
          <Button variant="secondary" size="sm" onClick={() => void rejectAll()}>
            Reject all
          </Button>
          <Button variant="secondary" size="sm" onClick={openSettings}>
            Customize
          </Button>
        </div>
      </div>
    </aside>
  );
}
