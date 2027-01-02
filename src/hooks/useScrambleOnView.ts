"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import {
  isScrambleableChar,
  SCRAMBLE_CHARS,
} from "@/lib/heading-scramble";

export { isScrambleableChar, SCRAMBLE_CHARS };

// Default timing bounds matching --scramble-duration and --scramble-tick CSS tokens
const DEFAULT_DURATION_MS = 1000;
const DEFAULT_TICK_MS = 40;
const MIN_DURATION_MS = 700;
const MAX_DURATION_MS = 1400;
const INITIAL_LOAD_DELAY_MS = 150;

export type ScramblePhase = "ssr" | "primed" | "animating" | "done";

interface UseScrambleOptions {
  // Start immediately after a brief 150ms delay (used for above-the-fold Hero headlines)
  immediate?: boolean;
}

interface ScrambleState {
  phase: ScramblePhase;
  chars: string[];
  resolved: boolean[];
}

// Picks one random character from the shared scramble glyph pool
function pickRandomGlyph(): string {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

// Builds an initial scrambled snapshot where every scrambleable glyph starts randomized
function buildInitialScrambled(targetChars: readonly string[]): {
  chars: string[];
  resolved: boolean[];
} {
  return {
    chars: targetChars.map((ch) =>
      isScrambleableChar(ch) ? pickRandomGlyph() : ch
    ),
    resolved: targetChars.map((ch) => !isScrambleableChar(ch)),
  };
}

// Reads a CSS millisecond/second custom property (e.g. "1000ms" or "1s") with safe fallback
function readCssDurationMs(tokenName: string, fallbackMs: number): number {
  if (typeof document === "undefined" || typeof getComputedStyle === "undefined") {
    return fallbackMs;
  }
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(tokenName)
    .trim();
  if (!raw) return fallbackMs;
  const parsed = Number.parseFloat(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return fallbackMs;
  return raw.endsWith("ms") ? parsed : raw.endsWith("s") ? parsed * 1000 : parsed;
}

// Scales scramble duration cleanly by heading length, clamped between 700ms and 1400ms
function computeScaledDuration(charCount: number, baseMs: number): number {
  const scaled = Math.round((baseMs * Math.max(1, charCount)) / 18);
  return Math.min(MAX_DURATION_MS, Math.max(MIN_DURATION_MS, scaled));
}

// Checks whether the heading is already positioned inside the visible viewport on load
function isElementInViewport(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  return (
    rect.height > 0 &&
    rect.top < window.innerHeight * 0.95 &&
    rect.bottom > window.innerHeight * 0.05
  );
}

// Returns true when either site preferences or OS prefers-reduced-motion asks for no motion
function prefersNoMotion(prefReduceMotion: boolean): boolean {
  if (prefReduceMotion) return true;
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Hook that scrambles headline letters once on first viewport entry and settles left-to-right
export function useScrambleOnView(
  targetChars: readonly string[],
  options: UseScrambleOptions = {}
) {
  const { immediate = false } = options;
  const { shouldReduceMotion } = usePreferences();
  const rootRef = useRef<HTMLSpanElement>(null);
  // Prevent the animation from ever replaying after scrolling back up
  const hasPlayedRef = useRef(false);

  const [state, setState] = useState<ScrambleState>(() => ({
    phase: shouldReduceMotion ? "done" : "ssr",
    chars: [...targetChars],
    resolved: targetChars.map(() => true),
  }));

  // Reset if reduced-motion preference turns on or prime initial glyphs before paint on load
  useLayoutEffect(() => {
    if (prefersNoMotion(shouldReduceMotion) || hasPlayedRef.current) {
      setState({
        phase: "done",
        chars: [...targetChars],
        resolved: targetChars.map(() => true),
      });
      return;
    }

    // Replace visible glyphs before browser paint so above-the-fold headings do not flash final text
    const initial = buildInitialScrambled(targetChars);
    setState({
      phase: "primed",
      chars: initial.chars,
      resolved: initial.resolved,
    });
  }, [shouldReduceMotion, targetChars]);

  // Observe viewport visibility and run one requestAnimationFrame loop when visible
  useEffect(() => {
    if (prefersNoMotion(shouldReduceMotion) || hasPlayedRef.current) return;
    const el = rootRef.current;
    if (!el) return;

    let rafId = 0;
    let delayTimer: ReturnType<typeof setTimeout> | undefined;
    let started = false;
    let observer: IntersectionObserver | undefined;
    let isPaused = document.hidden;
    let lastFrameTime = performance.now();

    // Starts the single rAF decode loop once per page load
    const startLoop = () => {
      if (started || hasPlayedRef.current) return;
      started = true;
      observer?.disconnect();

      const baseDuration = readCssDurationMs(
        "--scramble-duration",
        DEFAULT_DURATION_MS
      );
      const tickMs = readCssDurationMs("--scramble-tick", DEFAULT_TICK_MS);
      const totalDuration = computeScaledDuration(
        targetChars.length,
        baseDuration
      );

      // Assign left-to-right settle thresholds with a slight random stagger per letter
      const resolveAt = targetChars.map((_, index) => {
        const linear =
          0.12 + (index / Math.max(1, targetChars.length - 1)) * 0.8;
        const jitter = (Math.random() - 0.5) * 0.08;
        return Math.min(0.98, Math.max(0.05, linear + jitter));
      });

      let elapsedMs = 0;
      let lastTickElapsed = -tickMs;
      lastFrameTime = performance.now();

      const step = (now: number) => {
        // Pause progress accumulation while the browser tab is hidden
        if (!isPaused && !document.hidden) {
          elapsedMs += Math.max(0, now - lastFrameTime);
        }
        lastFrameTime = now;

        const progress = Math.min(1, elapsedMs / totalDuration);

        if (progress >= 1) {
          hasPlayedRef.current = true;
          setState({
            phase: "done",
            chars: [...targetChars],
            resolved: targetChars.map(() => true),
          });
          return;
        }

        // Every ~40ms (--scramble-tick), refresh unresolved letters with new random glyphs
        if (elapsedMs - lastTickElapsed >= tickMs) {
          lastTickElapsed = elapsedMs;
          const nextResolved = targetChars.map(
            (ch, idx) => !isScrambleableChar(ch) || progress >= resolveAt[idx]
          );
          const nextChars = targetChars.map((ch, idx) =>
            nextResolved[idx] ? ch : pickRandomGlyph()
          );
          setState({
            phase: "animating",
            chars: nextChars,
            resolved: nextResolved,
          });
        }

        rafId = requestAnimationFrame(step);
      };

      rafId = requestAnimationFrame(step);
    };

    const scheduleInitialStart = () => {
      delayTimer = setTimeout(startLoop, INITIAL_LOAD_DELAY_MS);
    };

    if (immediate || isElementInViewport(el)) {
      scheduleInitialStart();
    } else if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            startLoop();
          }
        },
        { threshold: 0.45 }
      );
      observer.observe(el);
    } else {
      // Fallback for legacy environments without IntersectionObserver
      startLoop();
    }

    // Re-check visibility after anchor link jumps (#mission, #log, #engine, #about, etc.)
    const handleHashChange = () => {
      if (!started && isElementInViewport(el)) {
        startLoop();
      }
    };
    window.addEventListener("hashchange", handleHashChange);

    // Sync frame timestamp cleanly when returning to a backgrounded tab
    const handleVisibility = () => {
      if (document.hidden) {
        isPaused = true;
      } else {
        lastFrameTime = performance.now();
        isPaused = false;
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (delayTimer !== undefined) clearTimeout(delayTimer);
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [immediate, shouldReduceMotion, targetChars]);

  return {
    ref: rootRef,
    phase: state.phase,
    chars: state.chars,
    resolved: state.resolved,
  };
}
