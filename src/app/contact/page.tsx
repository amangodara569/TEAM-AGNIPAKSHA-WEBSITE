import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { IconLink } from "@/components/ui/IconLink";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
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
        className="grid min-h-screen grid-cols-1 py-0 lg:grid-cols-12"
      >
        <div className="relative flex min-h-96 items-end overflow-hidden bg-bg-alt lg:col-span-6 lg:min-h-screen">
          <div className="absolute inset-0">
            <ImagePlaceholder
              label={hero.imageLabel}
              fill
              priority
              className="rounded-none border-0"
            />
            <div
              aria-hidden="true"
              className="contact-overlay pointer-events-none absolute inset-0"
            />
          </div>

          <div className="relative z-10 px-6 pb-16 pt-32 md:px-12 lg:px-16 lg:pb-20">
            <Reveal>
              <h1 className="font-display text-3xl leading-snug uppercase tracking-wide text-text md:text-5xl">
                {hero.headline}
              </h1>
              <p className="mt-5 font-display text-xs uppercase tracking-widest text-muted">
                {hero.subline}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-bg px-6 py-16 md:px-12 lg:col-span-6 lg:px-16 lg:pt-32 lg:pb-20">
          <Reveal delay={0.12}>
            <p className="mb-10 font-display text-xs uppercase tracking-widest text-muted">
              {form.lede}
            </p>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-12 flex max-w-xl flex-wrap gap-x-10 gap-y-5 border-t border-border pt-6 font-display text-xs uppercase tracking-widest text-muted">
              <div>
                <span className="mb-1.5 block font-semibold text-text">
                  {details.phoneLabel}
                </span>
                <a
                  href={`tel:${details.phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-accent"
                >
                  {details.phone}
                </a>
              </div>

              <div>
                <span className="mb-1.5 block font-semibold text-text">
                  {details.emailLabel}
                </span>
                <IconLink
                  href={`mailto:${details.email}`}
                  label={details.email}
                />
              </div>

              <div>
                <span className="mb-1.5 block font-semibold text-text">
                  {details.locationLabel}
                </span>
                <span>{details.location}</span>
              </div>

              <div>
                <span className="mb-1.5 block font-semibold text-text">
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
