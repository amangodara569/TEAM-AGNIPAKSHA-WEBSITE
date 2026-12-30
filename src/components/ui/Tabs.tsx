"use client";

import { useEffect } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { Button } from "@/components/ui/Button";
import { MOTION_EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface TabOption {
  id: string;
  number: string;
  label: string;
  tagline: string;
}

interface TabsProps {
  items: readonly TabOption[];
  activeId: string | null;
  onChange: (id: string | null) => void;
  closeLabel: string;
  renderPreview?: (item: TabOption) => ReactNode;
  renderPanel: (item: TabOption) => ReactNode;
}

// Desktop 12-col bento spans matching the 5+4+3 and 3+4+5 overview grid
const OVERVIEW_SPANS = [
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-4",
  "lg:col-span-5",
] as const;

// Shared tab switcher supporting 6-card overview, in-place detail view, and keyboard nav
export function Tabs({
  items,
  activeId,
  onChange,
  closeLabel,
  renderPreview,
  renderPanel,
}: TabsProps) {
  const { shouldReduceMotion: prefersReducedMotion } = usePreferences();
  const activeItem = items.find((item) => item.id === activeId) ?? null;

  // Close the detail panel back to the 6-card overview when Escape is pressed
  useEffect(() => {
    if (!activeId) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeId, onChange]);

  // Move focus and selection across tabs with Left/Right or Up/Down arrow keys
  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = items[(index + 1) % items.length];
      if (next) onChange(next.id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = items[(index - 1 + items.length) % items.length];
      if (prev) onChange(prev.id);
    }
  };

  if (!activeItem) {
    return (
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-expanded="false"
            onClick={() => onChange(item.id)}
            className={cn(
              "group relative flex min-h-64 flex-col justify-between overflow-hidden border border-border bg-bg-alt p-6 text-left transition-colors duration-300 hover:border-text/40",
              OVERVIEW_SPANS[index] ?? "lg:col-span-4"
            )}
          >
            <div>
              <span className="block font-mono text-xs tracking-widest text-muted">
                {item.number}
              </span>
              <span className="mt-4 block font-display text-lg font-semibold uppercase tracking-wide text-text">
                {item.label}
              </span>
              <span className="mt-2 block text-sm text-muted">
                {item.tagline}
              </span>
            </div>

            <Plus
              aria-hidden="true"
              className="absolute top-6 right-6 h-4 w-4 text-text transition-transform duration-300 group-hover:rotate-90"
            />

            {renderPreview && (
              <div className="pointer-events-none mt-4 w-3/4 self-end opacity-45 transition-all duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:opacity-85">
                {renderPreview(item)}
              </div>
            )}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
      {/* On mobile, show horizontally scrollable snap tabs above the detail panel for thumb switching */}
      <div
        role="tablist"
        aria-label="Rocket subsystems"
        className="no-scrollbar order-first flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 lg:order-last lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {items.map((item, index) => {
          const isSelected = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={(e) => {
                onChange(isSelected ? null : item.id);
                e.currentTarget.scrollIntoView({
                  behavior: prefersReducedMotion ? "auto" : "smooth",
                  inline: "center",
                  block: "nearest",
                });
              }}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={cn(
                "flex min-h-[var(--touch-target)] shrink-0 snap-start items-center justify-between gap-3 border px-4 py-2.5 text-left transition-colors duration-200 lg:min-h-14 lg:flex-1 lg:px-5 lg:py-3",
                isSelected
                  ? // Neutral active border instead of orange border (was border-accent)
                    "border-text/60 bg-surface text-text"
                  : "border-border bg-bg-alt text-text/85 hover:border-text/40 hover:text-text"
              )}
            >
              <span className="flex items-center gap-3 lg:gap-4">
                <span
                  className={cn(
                    "font-mono text-xs tracking-widest",
                    isSelected ? "text-accent" : "text-muted"
                  )}
                >
                  {item.number}
                </span>
                <span className="font-display text-xs font-semibold uppercase tracking-wider whitespace-nowrap">
                  {item.label}
                </span>
              </span>

              <Plus
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 shrink-0 transition-transform duration-300",
                  isSelected && "rotate-45 text-accent"
                )}
              />
            </button>
          );
        })}
      </div>

      <div className="relative min-w-0 border border-border bg-bg-alt p-5 sm:p-6 md:p-8 lg:col-span-8">
        <div className="mb-6 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChange(null)}
            ariaLabel={`${closeLabel} (close detail)`}
          >
            <span>{closeLabel}</span>
            <X aria-hidden="true" className="h-3.5 w-3.5" />
          </Button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeItem.id}
            role="tabpanel"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: MOTION_EASE }}
          >
            {renderPanel(activeItem)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
