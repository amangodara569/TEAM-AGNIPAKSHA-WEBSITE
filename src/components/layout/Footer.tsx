"use client";

import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconLink } from "@/components/ui/IconLink";
import { NavLink } from "@/components/ui/NavLink";
import { Reveal } from "@/components/ui/Reveal";
import { homeContent } from "@/content/home";

// Global footer mounted once in RootLayout so it renders on every page
export function Footer() {
  const {
    brandLabel,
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
          <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-display text-xs uppercase tracking-widest text-text">
                {brandLabel}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                {description}
              </p>
            </div>

            <nav
              aria-label={exploreAriaLabel}
              className="flex flex-col items-start gap-3 lg:col-span-3"
            >
              <h2 className="mb-1 font-display text-xs uppercase tracking-widest text-text">
                {exploreHeading}
              </h2>
              {exploreLinks.map((item) => (
                <NavLink key={item.label} href={item.href}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex flex-col items-start gap-3 lg:col-span-2">
              <h2 className="mb-1 font-display text-xs uppercase tracking-widest text-text">
                {contactHeading}
              </h2>
              <IconLink href={`mailto:${email}`} label={email} />
              <NavLink href={contactFormHref}>{contactFormLabel}</NavLink>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-2">
              <h2 className="mb-1 font-display text-xs uppercase tracking-widest text-text">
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

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 text-xs text-muted">
          <span className="font-mono uppercase tracking-widest">
            {copyright}
          </span>
          <Button variant="link" onClick={scrollToTop}>
            <span>{backToTopLabel}</span>
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </Button>
        </div>
      </Container>
    </footer>
  );
}
