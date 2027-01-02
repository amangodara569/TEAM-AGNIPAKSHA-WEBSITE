"use client";

import { useEffect, useState } from "react";
import { BrandText } from "@/components/ui/BrandText";
import type { ProjectItem } from "@/content/projects";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  items: readonly ProjectItem[];
}

// Sticky scrollspy sidebar with CSS accent bar on desktop and 44px horizontal snap pills on mobile
export function ProjectSidebar({ items }: ProjectSidebarProps) {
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
      className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto border-b border-border pb-3 lg:sticky lg:top-28 lg:flex-col lg:gap-1.5 lg:self-start lg:overflow-visible lg:border-b-0 lg:pb-0"
    >
      {items.map((item) => {
        const isActive = item.slug === activeSlug;

        return (
          <a
            key={item.id}
            href={`#${item.slug}`}
            className={cn(
              "project-sidebar-link group relative flex min-h-[var(--touch-target)] shrink-0 snap-start flex-col justify-center py-2.5 pl-5 transition-all duration-300 lg:shrink",
              isActive
                ? "is-active pl-7 text-text"
                : "text-muted hover:text-text"
            )}
          >
            {isActive && (
              <span
                aria-hidden="true"
                className="project-sidebar-indicator absolute top-1/2 left-0 h-1 w-4 -translate-y-1/2 rounded-full bg-accent transition-all duration-300"
              />
            )}
            <span className="block font-mono text-xs tracking-widest text-muted">
              {item.year}
            </span>
            {/* Larger rocket/motor/engine title with blue glow on active/hover */}
            <span className="project-sidebar-title mt-1 block font-display text-xl font-bold uppercase tracking-wider transition-all duration-300 lg:text-2xl">
              <BrandText text={item.name} />
            </span>
          </a>
        );
      })}
    </nav>
  );
}
