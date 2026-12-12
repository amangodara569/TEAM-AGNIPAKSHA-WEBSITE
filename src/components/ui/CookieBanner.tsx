"use client";

import Link from "next/link";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { Button } from "@/components/ui/Button";

// Bottom consent banner with safe-area padding, compact scrolling on short viewports, and 44px touch actions
export function CookieBanner() {
  const { showBanner, acceptAll, rejectAll, openSettings } = usePreferences();

  if (!showBanner) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 max-h-[45svh] overflow-y-auto overscroll-contain border-t border-border bg-bg/98 px-4 pt-3 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] sm:px-5 md:px-8 md:py-4"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
        <p className="max-w-2xl text-xs leading-relaxed text-muted md:text-sm">
          We use necessary cookies to remember your choice and optional cookies
          for UI preferences and anonymous section counts.{" "}
          <Link
            href="/cookies"
            className="inline-flex min-h-[var(--touch-target)] items-center underline text-text hover:text-accent"
          >
            Cookie Policy
          </Link>
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void acceptAll()}
            className="px-3.5 text-[11px] sm:px-4 sm:text-xs"
          >
            Accept all
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void rejectAll()}
            className="px-3.5 text-[11px] sm:px-4 sm:text-xs"
          >
            Reject all
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={openSettings}
            className="px-3.5 text-[11px] sm:px-4 sm:text-xs"
          >
            Customize
          </Button>
        </div>
      </div>
    </aside>
  );
}
