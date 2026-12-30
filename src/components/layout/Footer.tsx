"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconLink } from "@/components/ui/IconLink";
import { NavLink } from "@/components/ui/NavLink";
import { Reveal } from "@/components/ui/Reveal";
import { homeContent } from "@/content/home";

// Global footer mounted once in RootLayout so it renders on every page
export function Footer() {
  const { openSettings } = usePreferences();
  const {
    brandLabel,
    brandLogoSrc,
    description,
    exploreHeading,
    exploreAriaLabel,
    exploreLinks,
    contactHeading,
    email,
    contactFormLabel,
    contactFormHref,
    followHeading,
    followLinks,
    copyright,
    wordmark,
    backToTopLabel,
  } = homeContent.footer;

  // Smoothly scroll back to the top of the current page
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-bg">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 lg:col-span-4">
              {/* Show the team emblem alongside the team name in the footer */}
              <div className="flex items-center gap-3">
                <Image
                  src={brandLogoSrc}
                  alt={brandLabel}
                  width={40}
                  height={40}
                  sizes="40px"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <p className="font-display text-xs font-semibold uppercase tracking-widest text-text">
                  {brandLabel}
                </p>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-text/80">
                {description}
              </p>
            </div>

            <nav
              aria-label={exploreAriaLabel}
              className="flex flex-col items-start gap-3 lg:col-span-2"
            >
              <h2 className="mb-1 font-display text-xs font-semibold uppercase tracking-widest text-text">
                {exploreHeading}
              </h2>
              {exploreLinks.map((item) => (
                <NavLink key={item.label} href={item.href}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex min-w-0 flex-col items-start gap-3 lg:col-span-4">
              <h2 className="mb-1 font-display text-xs font-semibold uppercase tracking-widest text-text">
                {contactHeading}
              </h2>
              <IconLink
                href={`mailto:${email}`}
                label={email}
                className="break-all"
              />
              <NavLink href={contactFormHref}>{contactFormLabel}</NavLink>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-2">
              <h2 className="mb-1 font-display text-xs font-semibold uppercase tracking-widest text-text">
                {followHeading}
              </h2>
              {followLinks.map((social) => (
                <IconLink
                  key={social.label}
                  href={social.href}
                  label={social.label}
                />
              ))}
            </div>
          </div>
        </Reveal>

        <div
          aria-hidden="true"
          className="ft-wordmark select-none overflow-hidden pb-2 text-center font-display leading-none tracking-wide whitespace-nowrap text-transparent bg-gradient-to-b from-text/20 to-transparent bg-clip-text"
        >
          {wordmark}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 text-xs text-muted">
          <span className="font-mono uppercase tracking-widest">
            {copyright}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <NavLink href="/privacy">Privacy</NavLink>
            <NavLink href="/cookies">Cookies</NavLink>
            <Button variant="link" onClick={openSettings}>
              Cookie settings
            </Button>
            <Button variant="link" onClick={scrollToTop}>
              <span>{backToTopLabel}</span>
              <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
