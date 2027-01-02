import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { IconLink } from "@/components/ui/IconLink";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { Section } from "@/components/ui/Section";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = {
  title: contactContent.meta.title,
  description: contactContent.meta.description,
  alternates: { canonical: "/contact" },
};

// Contact Us page matching the 2-column split layout without any "Get in touch" button
export default function ContactPage() {
  const { hero, form, details } = contactContent;

  return (
    <main>
      <Section
        fullBleed
        className="hero-min-h grid grid-cols-1 py-0 lg:grid-cols-12"
      >
        <div className="relative flex min-h-64 items-end overflow-hidden bg-bg-alt sm:min-h-80 lg:col-span-6 lg:min-h-screen">
          <div className="absolute inset-0">
            <ImagePlaceholder
              label={hero.imageLabel}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-none border-0"
            />
            <div
              aria-hidden="true"
              className="contact-overlay pointer-events-none absolute inset-0"
            />
          </div>

          <div className="relative z-10 px-4 pt-24 pb-10 sm:px-6 md:px-12 lg:px-16 lg:pb-20">
            {/* Render contact headline immediately on mobile for fast LCP */}
            <Reveal immediate>
              <h1
                aria-label={hero.headline}
                className="break-words font-display text-[length:var(--heading-h1)] leading-snug uppercase tracking-wide text-text lg:text-5xl"
              >
                <ScrambleText text={hero.headline} immediate />
              </h1>
              <p className="mt-4 font-display text-xs uppercase tracking-widest text-muted">
                {hero.subline}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-center bg-bg px-4 py-12 sm:px-6 sm:py-16 md:px-12 lg:col-span-6 lg:px-16 lg:pt-32 lg:pb-20">
          <Reveal immediate>
            <p className="mb-8 font-display text-xs uppercase tracking-widest text-muted sm:mb-10">
              {form.lede}
            </p>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-10 flex max-w-xl flex-wrap gap-x-8 gap-y-4 border-t border-border pt-6 font-display text-xs uppercase tracking-widest text-muted sm:mt-12 sm:gap-x-10 sm:gap-y-5">
              <div className="min-w-0">
                <span className="mb-1 block font-semibold text-text">
                  {details.phoneLabel}
                </span>
                <a
                  href={`tel:${details.phone.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[var(--touch-target)] items-center transition-colors hover:text-accent"
                >
                  {details.phone}
                </a>
              </div>

              <div className="min-w-0 max-w-full">
                <span className="mb-1 block font-semibold text-text">
                  {details.emailLabel}
                </span>
                <IconLink
                  href={`mailto:${details.email}`}
                  label={details.email}
                />
              </div>

              <div className="min-w-0">
                <span className="mb-1.5 block font-semibold text-text">
                  {details.locationLabel}
                </span>
                <span className="inline-flex min-h-[var(--touch-target)] items-center">
                  {details.location}
                </span>
              </div>

              <div className="min-w-0">
                <span className="mb-1 block font-semibold text-text">
                  {details.followLabel}
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {details.socials.map((social) => (
                    <IconLink
                      key={social.label}
                      href={social.href}
                      label={social.label}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </main>
  );
}
