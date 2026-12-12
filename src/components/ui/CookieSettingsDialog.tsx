"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { Button } from "@/components/ui/Button";

// Accessible cookie consent and UI preferences modal with Escape close, focus trap, and mobile scroll support
export function CookieSettingsDialog() {
  const {
    consent,
    prefs,
    closeSettings,
    saveConsent,
    updatePrefs,
  } = usePreferences();

  const [prefsAllowed, setPrefsAllowed] = useState(Boolean(consent?.prefs));
  const [analyticsAllowed, setAnalyticsAllowed] = useState(
    Boolean(consent?.analytics)
  );
  const dialogRef = useRef<HTMLDivElement>(null);

  // Trap focus inside the modal, lock background scroll, and close on Escape
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSettings();
        return;
      }
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [closeSettings]);

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/80 p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
      {/* Limit dialog height to 90svh and allow internal scrolling on small landscape phones */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-settings-title"
        className="max-h-[90svh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-md border border-border bg-bg p-5 text-text shadow-xl sm:p-6"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
          <h2
            id="cookie-settings-title"
            className="font-display text-base uppercase tracking-wide"
          >
            Cookie &amp; UI Settings
          </h2>
          <Button
            variant="icon"
            ariaLabel="Close cookie settings"
            onClick={closeSettings}
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-5 space-y-4 text-sm">
          <div className="flex items-center justify-between gap-4 border border-border p-3">
            <div>
              <p className="font-display text-xs uppercase tracking-wider text-text">
                Necessary
              </p>
              <p className="text-xs text-muted">
                Stores your consent choice (`site_consent`). Always active.
              </p>
            </div>
            <span className="font-mono text-xs uppercase text-accent">
              Always on
            </span>
          </div>

          <label className="flex min-h-[var(--touch-target)] cursor-pointer items-center justify-between gap-4 border border-border p-3">
            <div>
              <span className="block font-display text-xs uppercase tracking-wider text-text">
                Preferences
              </span>
              <span className="block text-xs text-muted">
                Saves motion, autoplay, and your last visited section.
              </span>
            </div>
            <input
              type="checkbox"
              checked={prefsAllowed}
              onChange={(e) => setPrefsAllowed(e.target.checked)}
              className="h-6 w-6 shrink-0 accent-accent"
            />
          </label>

          <label className="flex min-h-[var(--touch-target)] cursor-pointer items-center justify-between gap-4 border border-border p-3">
            <div>
              <span className="block font-display text-xs uppercase tracking-wider text-text">
                Anonymous Analytics
              </span>
              <span className="block text-xs text-muted">
                Sends cookie-less section view counts with no visitor ID.
              </span>
            </div>
            <input
              type="checkbox"
              checked={analyticsAllowed}
              onChange={(e) => setAnalyticsAllowed(e.target.checked)}
              className="h-6 w-6 shrink-0 accent-accent"
            />
          </label>

          <div className="space-y-3 border-t border-border pt-4">
            <p className="font-display text-xs uppercase tracking-widest text-muted">
              Display Preferences
            </p>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-text">Reduce animations</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  void updatePrefs({
                    motion: prefs.motion === "reduced" ? "auto" : "reduced",
                  })
                }
              >
                {prefs.motion === "reduced" ? "On" : "Auto"}
              </Button>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-text">Hero slideshow autoplay</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  void updatePrefs({
                    slideshowAutoplay: !prefs.slideshowAutoplay,
                  })
                }
              >
                {prefs.slideshowAutoplay ? "On" : "Off"}
              </Button>
            </div>
            {!prefsAllowed && (
              <p className="text-xs text-muted">
                Applied for this page view only unless Preferences cookies are
                enabled.
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-border pt-4">
          <Button variant="ghost" size="sm" onClick={closeSettings}>
            Cancel
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() =>
              void saveConsent({
                prefs: prefsAllowed,
                analytics: analyticsAllowed,
              })
            }
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}
