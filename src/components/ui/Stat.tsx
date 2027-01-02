"use client";

import { useEffect, useRef, useState } from "react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { cn } from "@/lib/utils";

// Props accepted by the Stat metric display component
interface StatProps {
  value: string;
  unit?: string;
  label: string;
  countUp?: boolean;
  decimals?: number;
  className?: string;
}

// Total duration for the scroll-triggered count-up animation in milliseconds
const COUNT_DURATION_MS = 1500;

// Shared metric display supporting optional 1500ms cubic ease-out scroll count-up
export function Stat({
  value,
  unit,
  label,
  countUp = false,
  decimals = 0,
  className,
}: StatProps) {
  const { shouldReduceMotion: prefersReducedMotion } = usePreferences();
  const rootRef = useRef<HTMLDivElement>(null);
  const targetNumber = Number.parseFloat(value);
  const canAnimate =
    countUp && !prefersReducedMotion && Number.isFinite(targetNumber);

  // Format numeric values with fixed decimals when requested, keeping non-numeric strings intact
  const staticValue =
    Number.isFinite(targetNumber) && decimals > 0
      ? targetNumber.toFixed(decimals)
      : value;

  // Store the animated display string; falls back to the formatted static value immediately
  const [displayValue, setDisplayValue] = useState(staticValue);
  const hasAnimated = useRef(false);

  // Animate from 0 to targetNumber once when scrolled into view
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !canAnimate || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const startTime = performance.now();
        // Advance the eased count-up frame by frame and land on the exact target at progress === 1
        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / COUNT_DURATION_MS, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const nextValue =
            progress === 1
              ? targetNumber.toFixed(decimals)
              : (targetNumber * eased).toFixed(decimals);
          setDisplayValue(nextValue);
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [canAnimate, decimals, targetNumber]);

  return (
    <div ref={rootRef} className={cn("flex flex-col gap-1", className)}>
      <span className="font-display text-2xl leading-none tabular-nums text-text md:text-4xl">
        {canAnimate ? displayValue : staticValue}
        {unit && (
          <small className="ml-1.5 text-xs uppercase tracking-widest text-muted">
            {unit}
          </small>
        )}
      </span>
      {label && (
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          {label}
        </span>
      )}
    </div>
  );
}
