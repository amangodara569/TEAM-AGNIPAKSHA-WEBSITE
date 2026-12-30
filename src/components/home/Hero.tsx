"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ResumeChip } from "@/components/ui/ResumeChip";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Slideshow } from "@/components/ui/Slideshow";
import { homeContent } from "@/content/home";

// Formats a 1-based slide index as two digits (e.g. 1 -> "01")
function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

// Full-screen Hero section with background slideshow, staggered intro, and scroll cue
export function Hero() {
  const {
    // Commented out while heroLabel is hidden in src/content/home.ts
    // heroLabel,
    heroHeadline,
    heroHighlight,
    heroSubline,
    ctaLabel,
    ctaHref,
    scrollLabel,
    scrollHref,
    scrollAriaLabel,
    heroSlides,
  } = homeContent.hero;

  // Keep the kicker counter synced with the active slide in Slideshow
  const [slideIndex, setSlideIndex] = useState(0);
  const counterText = `${padTwo(slideIndex + 1)} / ${padTwo(heroSlides.length)}`;

  return (
    // Use hero-min-h (100svh with 100vh fallback) so the browser bar never clips controls
    <Section
      id="top"
      fullBleed
      className="hero-min-h relative flex items-center overflow-hidden pt-[calc(var(--nav-height)+1.5rem)] pb-24"
    >
      <div className="absolute inset-0">
        {/* Disable pauseOnHover on the full-screen background so cursor position does not freeze auto-sliding */}
        <Slideshow
          items={heroSlides}
          showCounter={false}
          pauseOnHover={false}
          onIndexChange={setSlideIndex}
        />
        <div
          aria-hidden="true"
          className="hero-overlay pointer-events-none absolute inset-0"
        />
      </div>

      {/* Use wide container and max-w-6xl so the hero sits further left and keeps AGNIPAKSHA on one line */}
      <Container size="wide" className="relative z-10 pointer-events-none">
        <div className="max-w-6xl space-y-4 pointer-events-auto sm:space-y-6">
          {/* Render hero intro immediately (no initial opacity:0) so LCP paints on first frame */}
          <Reveal immediate>
            <p className="flex items-center gap-4 font-display text-xs uppercase tracking-widest text-text">
              {/* <span>{heroLabel}</span> */}
              <span className="font-mono text-accent">{counterText}</span>
            </p>
          </Reveal>

          <Reveal immediate>
            {/* Render MEET on the first line and AGNIPAKSHA in blue on the second line */}
            <h1 className="break-words font-display text-[length:var(--heading-hero)] leading-tight uppercase tracking-wide text-text">
              <span className="block">{heroHeadline}</span>
              <span className="block text-hero-brand">{heroHighlight}</span>
            </h1>
          </Reveal>

          <Reveal immediate>
            <p className="max-w-xl text-base text-muted md:text-lg">
              {heroSubline}
            </p>
          </Reveal>

          <Reveal immediate>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Button variant="primary" size="lg" href={ctaHref} arrow>
                {ctaLabel}
              </Button>
              <ResumeChip />
            </div>
          </Reveal>
        </div>
      </Container>

      <Link
        href={scrollHref}
        aria-label={scrollAriaLabel}
        className="absolute right-4 bottom-6 z-20 inline-flex min-h-[var(--touch-target)] items-center gap-2 px-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-text md:right-8 md:bottom-8"
      >
        <span>{scrollLabel}</span>
        <ArrowDown
          aria-hidden="true"
          className="h-4 w-4 motion-safe:animate-bounce"
        />
      </Link>
    </Section>
  );
}
