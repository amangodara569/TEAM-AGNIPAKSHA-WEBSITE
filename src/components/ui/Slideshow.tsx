"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import {
  HERO_SLIDE_INTERVAL_MS,
  HERO_ZOOM_DURATION,
  HERO_ZOOM_SCALE,
  MOTION_DUR_SLOW,
  MOTION_EASE,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface SlideItem {
  label: string;
  src?: string;
  alt?: string;
}

interface SlideshowProps {
  items: readonly SlideItem[];
  interval?: number;
  showArrows?: boolean;
  showCounter?: boolean;
  showDots?: boolean;
  onIndexChange?: (index: number) => void;
  className?: string;
}

// Formats a 1-based slide number as two digits (e.g. 1 -> "01")
function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

// Reusable accessible slideshow with autoplay, crossfade, swipe, and keyboard support
export function Slideshow({
  items,
  interval = HERO_SLIDE_INTERVAL_MS,
  showArrows = true,
  showCounter = true,
  showDots = true,
  onIndexChange,
  className,
}: SlideshowProps) {
  const { shouldReduceMotion: prefersReducedMotion, slideshowAutoplay } =
    usePreferences();

  // Track which slide is currently visible
  const [index, setIndex] = useState(0);

  // Pause autoplay while the pointer hovers over the slideshow
  const [isHovered, setIsHovered] = useState(false);

  // Pause autoplay when the browser tab is hidden
  const [isHidden, setIsHidden] = useState(false);

  // Remember where a touch gesture started so we can detect left/right swipes
  const touchStartX = useRef<number | null>(null);

  const total = items.length;

  // Move to a target slide index and wrap around cleanly
  const goTo = (next: number) => {
    if (total === 0) return;
    const wrapped = (next + total) % total;
    setIndex(wrapped);
    onIndexChange?.(wrapped);
  };

  // Listen for tab visibility changes so hidden tabs do not advance slides
  useEffect(() => {
    const onVisibility = () => setIsHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Preload the next slide image before the transition happens
  useEffect(() => {
    if (total < 2) return;
    const nextItem = items[(index + 1) % total];
    if (nextItem?.src) {
      const preloadImg = new window.Image();
      preloadImg.src = nextItem.src;
    }
  }, [index, items, total]);

  // Go to the next slide on an interval, restarting whenever index changes
  useEffect(() => {
    if (!slideshowAutoplay || prefersReducedMotion || isHovered || isHidden || total < 2) return;
    const timer = setInterval(() => {
      goTo(index + 1);
    }, interval);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, isHovered, isHidden, interval, total, prefersReducedMotion, slideshowAutoplay]);

  // Support left/right arrow keys when focus is inside the slideshow
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    }
  };

  // Record touch start X position on mobile
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  // Switch slide if the user swiped at least 40px horizontally
  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    goTo(delta < 0 ? index + 1 : index - 1);
  };

  if (total === 0) return null;

  const current = items[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Hero slideshow"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={cn("relative h-full w-full overflow-hidden", className)}
    >
      <div aria-live="polite" className="sr-only">
        {`Slide ${index + 1} of ${total}: ${current.label}`}
      </div>

      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current.label}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: MOTION_DUR_SLOW, ease: MOTION_EASE }}
          className="absolute inset-0"
        >
          <motion.div
            initial={
              prefersReducedMotion ? { scale: 1 } : { scale: HERO_ZOOM_SCALE }
            }
            animate={{ scale: 1 }}
            transition={{ duration: HERO_ZOOM_DURATION, ease: "easeOut" }}
            className="h-full w-full"
          >
            <ImagePlaceholder
              label={current.label}
              src={current.src}
              alt={current.alt}
              priority={index === 0}
              fill
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {showCounter && (
        <div className="pointer-events-none absolute top-6 right-6 z-20 font-mono text-xs tracking-widest text-text">
          {`${padTwo(index + 1)} / ${padTwo(total)}`}
        </div>
      )}

      {showArrows && total > 1 && (
        <div className="pointer-events-none absolute inset-x-4 top-1/2 z-20 flex -translate-y-1/2 justify-between md:inset-x-8">
          <Button
            variant="icon"
            ariaLabel="Previous slide"
            onClick={() => goTo(index - 1)}
            className="pointer-events-auto"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </Button>
          <Button
            variant="icon"
            ariaLabel="Next slide"
            onClick={() => goTo(index + 1)}
            className="pointer-events-auto"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </Button>
        </div>
      )}

      {showDots && total > 1 && (
        <div
          role="tablist"
          aria-label="Choose slide"
          className="absolute bottom-8 left-5 z-20 flex items-center gap-2 md:left-8"
        >
          {items.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Slide ${i + 1}`}
                onClick={() => goTo(i)}
                className="flex min-h-11 min-w-7 items-center justify-center"
              >
                <span
                  className={cn(
                    "block h-0.5 transition-all duration-300",
                    active ? "w-8 bg-accent" : "w-5 bg-text/40 hover:bg-text/80"
                  )}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
