"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectItem } from "@/content/projects";
import { MOTION_EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  items: readonly ProjectItem[];
}

// Sticky scrollspy sidebar with animated accent bar on desktop and horizontal pills on mobile
export function ProjectSidebar({ items }: ProjectSidebarProps) {
  const prefersReducedMotion = useReducedMotion();

  // Track which project slug is currently in the middle band of the screen
  const [activeSlug, setActiveSlug] = useState(items[0]?.slug ?? "");

  // Observe each project article to keep the active sidebar item synced with scroll position
  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.slug))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSlug(entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Project index"
      className="no-scrollbar flex gap-4 overflow-x-auto border-b border-border pb-3 lg:sticky lg:top-28 lg:flex-col lg:gap-1.5 lg:self-start lg:overflow-visible lg:border-b-0 lg:pb-0"
    >
      {items.map((item) => {
        const isActive = item.slug === activeSlug;

        return (
          <a
            key={item.id}
            href={`#${item.slug}`}
            className={cn(
              "relative shrink-0 py-2 pl-5 transition-all duration-300 lg:shrink",
              isActive ? "pl-7 text-text" : "text-muted hover:text-text"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={
                  prefersReducedMotion ? undefined : "project-sidebar-bar"
                }
                aria-hidden="true"
                transition={{ duration: 0.35, ease: MOTION_EASE }}
                className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 bg-accent"
              />
            )}
            <span className="block font-mono text-xs tracking-widest">
              {item.year}
            </span>
            <span className="mt-1 block font-display text-xs uppercase tracking-wider">
              {item.name}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
