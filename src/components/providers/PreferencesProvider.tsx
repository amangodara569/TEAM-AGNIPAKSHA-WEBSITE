"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import {
  CONSENT_VERSION,
  type KnownSectionId,
} from "@/lib/cookies/constants";
import {
  setClientConsent,
  setClientPrefs,
} from "@/lib/cookies/client";
import {
  DEFAULT_PREFS,
  incrementTopSections,
  type ConsentInput,
  type SiteConsent,
  type SitePrefs,
} from "@/lib/cookies/schemas";

interface PreferencesContextValue {
  consent: SiteConsent | null;
  prefs: SitePrefs;
  shouldReduceMotion: boolean;
  slideshowAutoplay: boolean;
  showBanner: boolean;
  settingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  acceptAll: () => Promise<void>;
  rejectAll: () => Promise<void>;
  saveConsent: (input: ConsentInput) => Promise<void>;
  updatePrefs: (partial: Partial<SitePrefs>) => Promise<void>;
  recordSectionVisit: (sectionId: KnownSectionId) => Promise<void>;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

interface PreferencesProviderProps {
  children: ReactNode;
  initialConsent: SiteConsent | null;
  initialPrefs: SitePrefs;
  initialGpcOrDnt?: boolean;
}

// Single provider managing cookie consent, UI preferences, and reduced-motion state.
export function PreferencesProvider({
  children,
  initialConsent,
  initialPrefs,
  initialGpcOrDnt = false,
}: PreferencesProviderProps) {
  const osReducedMotion = Boolean(useReducedMotion());

  // Treat Sec-GPC / DNT as reject-all default without flashing the banner.
  const effectiveInitialConsent: SiteConsent | null =
    initialConsent ??
    (initialGpcOrDnt
      ? { v: CONSENT_VERSION, prefs: false, analytics: false, ts: 0 }
      : null);

  const [consent, setConsent] = useState<SiteConsent | null>(effectiveInitialConsent);
  const [prefs, setPrefs] = useState<SitePrefs>(initialPrefs);
  const [bannerDismissed, setBannerDismissed] = useState(
    Boolean(effectiveInitialConsent)
  );
  const [settingsOpen, setSettingsOpen] = useState(false);

  const shouldReduceMotion = osReducedMotion || prefs.motion === "reduced";
  const slideshowAutoplay = prefs.slideshowAutoplay && !shouldReduceMotion;

  const saveConsent = useCallback(async (input: ConsentInput) => {
    const saved = await setClientConsent(input);
    const nextConsent: SiteConsent = saved ?? {
      v: CONSENT_VERSION,
      prefs: input.prefs,
      analytics: input.analytics,
      ts: Date.now(),
    };
    setConsent(nextConsent);
    setBannerDismissed(true);
    setSettingsOpen(false);
    if (!nextConsent.prefs) {
      setPrefs(DEFAULT_PREFS);
    }
  }, []);

  const acceptAll = useCallback(
    () => saveConsent({ prefs: true, analytics: true }),
    [saveConsent]
  );

  const rejectAll = useCallback(
    () => saveConsent({ prefs: false, analytics: false }),
    [saveConsent]
  );

  // Apply preference updates immediately; persist to cookie only when Preferences consent is on.
  const updatePrefs = useCallback(
    async (partial: Partial<SitePrefs>) => {
      const next: SitePrefs = { ...prefs, ...partial };
      setPrefs(next);
      if (consent?.prefs) {
        await setClientPrefs(next);
      }
    },
    [consent?.prefs, prefs]
  );

  // Record last visited section and top 6 sections locally when Preferences consent is granted.
  const recordSectionVisit = useCallback(
    async (sectionId: KnownSectionId) => {
      if (!consent?.prefs) return;
      const next: SitePrefs = {
        ...prefs,
        lastSection: sectionId,
        topSections: incrementTopSections(prefs.topSections, sectionId),
      };
      setPrefs(next);
      await setClientPrefs(next);
    },
    [consent?.prefs, prefs]
  );

  const value = useMemo<PreferencesContextValue>(
    () => ({
      consent,
      prefs,
      shouldReduceMotion,
      slideshowAutoplay,
      showBanner: !bannerDismissed,
      settingsOpen,
      openSettings: () => setSettingsOpen(true),
      closeSettings: () => setSettingsOpen(false),
      acceptAll,
      rejectAll,
      saveConsent,
      updatePrefs,
      recordSectionVisit,
    }),
    [
      acceptAll,
      bannerDismissed,
      consent,
      prefs,
      recordSectionVisit,
      rejectAll,
      saveConsent,
      settingsOpen,
      shouldReduceMotion,
      slideshowAutoplay,
      updatePrefs,
    ]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

// Shared hook read by animated UI components, CookieBanner, CookieSettings, and ResumeChip.
export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  const osReducedMotion = Boolean(useReducedMotion());

  if (ctx) return ctx;

  // Safe fallback when a component is rendered standalone outside PreferencesProvider.
  return {
    consent: null,
    prefs: DEFAULT_PREFS,
    shouldReduceMotion: osReducedMotion,
    slideshowAutoplay: !osReducedMotion,
    showBanner: false,
    settingsOpen: false,
    openSettings: () => {},
    closeSettings: () => {},
    acceptAll: async () => {},
    rejectAll: async () => {},
    saveConsent: async () => {},
    updatePrefs: async () => {},
    recordSectionVisit: async () => {},
  };
}
