"use client";

import { usePreferences } from "@/components/providers/PreferencesProvider";
import type { MarqueeItem } from "@/content/home";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: readonly MarqueeItem[];
  className?: string;
}

// Renders one group of marquee items separated by small dots
function MarqueeGroup({
  items,
  ariaHidden = false,
}: {
  items: readonly MarqueeItem[];
  ariaHidden?: boolean;
}) {
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
      {items.map((item) => (
        <span
          key={item.highlight + item.caption}
          className="inline-flex items-center gap-6 pr-6 font-display text-xs uppercase tracking-widest whitespace-nowrap text-muted"
        >
          <span>
            <strong className="font-normal text-text">{item.highlight}</strong>{" "}
            {item.caption}
          </span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border" />
        </span>
      ))}
    </div>
  );
}

// Reusable horizontal marquee that pauses on hover and stops under reduced motion
export function Marquee({ items, className }: MarqueeProps) {
  const { shouldReduceMotion: prefersReducedMotion } = usePreferences();

  if (items.length === 0) return null;

  if (prefersReducedMotion) {
    return (
      <div className={cn("border-y border-border bg-bg py-4", className)}>
        <div className="flex flex-wrap items-center justify-center gap-y-2 px-5">
          <MarqueeGroup items={items} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "marquee-root overflow-hidden border-y border-border bg-bg py-4",
        className
      )}
    >
      <div className="marquee-track">
        <MarqueeGroup items={items} />
        {/* Duplicate the list once so the strip loops without a gap */}
        <MarqueeGroup items={items} ariaHidden />
      </div>
    </div>
  );
}
