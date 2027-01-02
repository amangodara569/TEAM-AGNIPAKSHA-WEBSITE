"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";

interface PreferencesContextValue {
  shouldReduceMotion: boolean;
  slideshowAutoplay: boolean;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

// Cookie-free provider supplying OS reduced-motion and slideshow autoplay preferences to UI components.
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const value = useMemo<PreferencesContextValue>(
    () => ({
      shouldReduceMotion,
      slideshowAutoplay: !shouldReduceMotion,
    }),
    [shouldReduceMotion]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

// Shared hook read by animated UI components (Reveal, Marquee, Slideshow, Tabs, RocketExplorer, Scramble).
export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  const osReducedMotion = Boolean(useReducedMotion());

  if (ctx) return ctx;

  // Safe fallback when a component renders standalone outside PreferencesProvider.
  return {
    shouldReduceMotion: osReducedMotion,
    slideshowAutoplay: !osReducedMotion,
  };
}
