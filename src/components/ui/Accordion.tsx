"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { BrandText } from "@/components/ui/BrandText";
import { MOTION_EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

// Single question-and-answer entry rendered inside Accordion
export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: readonly AccordionItem[];
  className?: string;
}

// Accessible Q&A accordion allowing one expanded item at a time
export function Accordion({ items, className }: AccordionProps) {
  const { shouldReduceMotion: prefersReducedMotion } = usePreferences();

  // Store the currently expanded item id (null when all items are collapsed)
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div
      className={cn("divide-y divide-border border-y border-border", className)}
    >
      {items.map((item) => {
        const isOpen = item.id === openId;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex min-h-14 w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-accent"
            >
              <span className="font-display text-sm uppercase tracking-wide text-text md:text-base">
                <BrandText text={item.question} />
              </span>
              <Plus
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 shrink-0 text-muted transition-transform duration-200",
                  isOpen && "rotate-45 text-accent"
                )}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={
                    prefersReducedMotion ? false : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    prefersReducedMotion ? undefined : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-prose pb-6 text-sm leading-relaxed text-muted md:text-base">
                    <BrandText text={item.answer} />
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
