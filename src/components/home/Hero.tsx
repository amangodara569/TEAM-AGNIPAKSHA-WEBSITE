"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ScrambleText } from "@/components/ui/ScrambleText";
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
    // Stack photo above text on mobile so widescreen photos are uncropped; full-screen overlay on desktop
    <Section
      id="top"
      fullBleed
      className="hero-desktop-h relative flex flex-col overflow-hidden pt-[calc(var(--nav-height)+env(safe-area-inset-top,0px))] pb-14 md:flex-row md:items-center md:pt-[calc(var(--nav-height)+1.5rem)] md:pb-24"
    >
      {/* Keep a 16:9 frame on mobile so team photos look just like the original image without zooming */}
      <div className="relative aspect-video w-full shrink-0 md:aspect-auto md:absolute md:inset-0 md:h-full">
        {/* Disable pauseOnHover on the full-screen background so cursor position does not freeze auto-sliding */}
        <Slideshow
          items={heroSlides}
          showCounter={false}
          pauseOnHover={false}
          onIndexChange={setSlideIndex}
        />
        {/* Soft bottom charcoal fade on mobile and full vignette fade on desktop so photos blend seamlessly */}
        <div
          aria-hidden="true"
          className="hero-mobile-fade pointer-events-none absolute inset-0 z-10 md:hidden"
        />
        <div
          aria-hidden="true"
          className="hero-overlay pointer-events-none absolute inset-0 z-10 hidden md:block"
        />
      </div>

      {/* Use wide container and max-w-6xl so the hero sits further left and keeps AGNIPAKSHA on one line */}
      <Container
        size="wide"
        className="relative z-20 pt-6 pointer-events-none md:pt-0"
      >
        <div className="max-w-6xl space-y-4 pointer-events-auto sm:space-y-6">
          {/* Render hero intro immediately (no initial opacity:0) so LCP paints on first frame */}
          <Reveal immediate>
            <p className="flex items-center gap-4 font-display text-xs uppercase tracking-widest text-text">
              {/* <span>{heroLabel}</span> */}
              <span className="font-mono text-accent">{counterText}</span>
            </p>
          </Reveal>

          <Reveal immediate>
            {/* Render smaller MEET on the first line and larger AGNIPAKSHA in blue below it */}
            <h1
              aria-label={`${heroHeadline} ${heroHighlight}`}
              className="break-words font-display leading-tight uppercase tracking-wide text-text"
            >
              <span className="block text-[length:var(--heading-hero-lead)] text-text">
                <ScrambleText text={heroHeadline} immediate />
              </span>
              <span className="block text-[length:var(--heading-hero)] text-hero-brand">
                <ScrambleText text={heroHighlight} tone="brand" immediate />
              </span>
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
            </div>
          </Reveal>
        </div>
      </Container>

      <Link
        href={scrollHref}
        aria-label={scrollAriaLabel}
        className="absolute right-4 bottom-3 z-20 inline-flex min-h-[var(--touch-target)] items-center gap-2 px-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-text md:right-8 md:bottom-8"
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
