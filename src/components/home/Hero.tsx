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
    heroLabel,
    heroHeadline,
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
    <Section
      id="top"
      fullBleed
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-24"
    >
      <div className="absolute inset-0">
        <Slideshow
          items={heroSlides}
          showCounter={false}
          onIndexChange={setSlideIndex}
        />
        <div
          aria-hidden="true"
          className="hero-overlay pointer-events-none absolute inset-0"
        />
      </div>

      <Container className="relative z-10 pointer-events-none">
        <div className="max-w-4xl space-y-6 pointer-events-auto">
          <Reveal>
            <p className="flex items-center gap-4 font-display text-xs uppercase tracking-widest text-text">
              <span>{heroLabel}</span>
              <span className="font-mono text-accent">{counterText}</span>
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="font-display text-4xl leading-tight uppercase tracking-wide text-text md:text-6xl lg:text-7xl">
              {heroHeadline}
            </h1>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="max-w-xl text-base text-muted md:text-lg">
              {heroSubline}
            </p>
          </Reveal>

          <Reveal delay={0.36}>
            <div className="flex flex-wrap items-center gap-4">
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
        className="absolute right-5 bottom-8 z-20 inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-text md:right-8"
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
