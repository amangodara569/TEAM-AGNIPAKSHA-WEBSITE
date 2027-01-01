"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useMobileHints } from "@/hooks/useMobileHints";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

// Lightweight GPU-only scroll reveal using CSS tokens and IntersectionObserver (no Framer Motion)
export function Reveal({
  children,
  delay = 0,
  immediate = false,
  className,
}: RevealProps) {
  const { shouldReduceMotion: prefersReducedMotion } = usePreferences();
  const { isMobileViewport, isSaveData } = useMobileHints();
  const rootRef = useRef<HTMLDivElement>(null);
  const skipMotion = immediate || prefersReducedMotion || isSaveData;

  // Visible immediately when motion is skipped; otherwise triggered when scrolled into view
  const [visible, setVisible] = useState(skipMotion);

  // Observe when the element enters the viewport so off-screen reveals play once, with a safe fallback
  useEffect(() => {
    if (skipMotion || visible) return;
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    // Reveal immediately if already inside or scrolled past the viewport
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.98) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Low threshold ensures tall sections on short phone screens still trigger cleanly
      { threshold: 0.01 }
    );

    observer.observe(el);

    // Safety fallback so content never stays permanently invisible if an observer callback misses
    const fallbackTimer = setTimeout(() => {
      setVisible(true);
      observer.disconnect();
    }, 1500);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [skipMotion, visible]);

  if (skipMotion) {
    return <div className={className}>{children}</div>;
  }

  // Use shorter mobile stagger delays so fast phone scrolling never feels sluggish
  const effectiveDelay = isMobileViewport ? Math.min(delay * 0.5, 0.16) : delay;

  return (
    <div
      ref={rootRef}
      style={
        effectiveDelay > 0 ? { transitionDelay: `${effectiveDelay}s` } : undefined
      }
      className={cn(visible ? "reveal-visible" : "reveal-hidden", className)}
    >
      {children}
    </div>
  );
}
