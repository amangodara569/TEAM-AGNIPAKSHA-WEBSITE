"use client";

import { useSyncExternalStore } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformationLike;
}

// Subscribe to coarse-pointer media query changes (touch phones/tablets).
function subscribeCoarsePointer(callback: () => void): () => void {
  const mql = window.matchMedia("(pointer: coarse)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

// Subscribe to small-viewport media query changes (< 768px).
function subscribeMobileViewport(callback: () => void): () => void {
  const mql = window.matchMedia("(max-width: 767px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

const noopSubscribe = () => () => {};

// Read browser Save-Data header/setting safely (defaults to false on SSR).
function getSaveDataSnapshot(): boolean {
  const nav = navigator as NavigatorWithConnection;
  return Boolean(nav.connection?.saveData);
}

// Detect mobile touch devices and Save-Data mode without SSR hydration mismatches.
export function useMobileHints() {
  // True on touch-first devices like phones where hover/heavy parallax should stay off.
  const isCoarsePointer = useSyncExternalStore(
    subscribeCoarsePointer,
    () => window.matchMedia("(pointer: coarse)").matches,
    () => false
  );

  // True when the viewport is narrower than the md (768px) breakpoint.
  const isMobileViewport = useSyncExternalStore(
    subscribeMobileViewport,
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false
  );

  // True when the user enabled Data Saver / Save-Data in their mobile browser.
  const isSaveData = useSyncExternalStore(
    noopSubscribe,
    getSaveDataSnapshot,
    () => false
  );

  return { isCoarsePointer, isMobileViewport, isSaveData };
}
