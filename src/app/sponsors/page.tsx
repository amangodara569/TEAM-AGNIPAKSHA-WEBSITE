import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { BlockHeading } from "@/components/ui/BlockHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { IconLink } from "@/components/ui/IconLink";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { NumberedItem } from "@/components/ui/NumberedItem";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sponsorsContent } from "@/content/sponsors";

export const metadata: Metadata = {
  title: sponsorsContent.meta.title,
  description: sponsorsContent.meta.description,
  alternates: { canonical: "/sponsors" },
};

// Sponsors page rendering each tier heading directly above its sponsor slot grid
export default function SponsorsPage() {
  const { header, tiers, emptyTierMessage, join } = sponsorsContent;

  return (
    <main>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        subtitle={header.subtitle}
        backHref={header.backHref}
        backLabel={header.backLabel}
      />

      {tiers.map((tier, index) => (
        <Section
          key={tier.id}
          id={tier.id}
          tone="base"
          className="border-t border-border py-14 md:py-20"
        >
          <Container>
            <Reveal delay={0.08 * (index % 3)}>
              <div className="flex flex-col gap-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs tracking-widest text-accent">
                    {tier.number}
                  </span>
                  <BlockHeading className="text-xl md:text-2xl lg:text-3xl">
                    {tier.name}
                  </BlockHeading>
                </div>

                {tier.items.length === 0 ? (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <Card className="border-dashed text-center">
                      <p className="font-mono text-xs uppercase tracking-widest text-muted">
                        {emptyTierMessage}
                      </p>
                    </Card>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {tier.items.map((item) => (
                      <a
                        key={item.id}
                        href={item.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        <Card variant="interactive" className="space-y-4">
                          <ImagePlaceholder
                            label={item.name}
                            src={item.logoSrc}
                            alt={item.name}
                            aspectRatio="3 / 2"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                          <div className="flex items-center justify-between gap-2 font-display text-xs uppercase tracking-widest text-text group-hover:text-accent">
                            <span>{item.name}</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </div>
                        </Card>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          </Container>
        </Section>
      ))}

      <Section id="join" tone="alt" className="border-t border-border">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={join.eyebrow}
              title={join.title}
              subtitle={join.subtitle}
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {join.benefits.map((benefit, index) => (
              <Reveal key={benefit.number} delay={0.08 * index}>
                <NumberedItem
                  number={benefit.number}
                  title={benefit.title}
                  body={benefit.body}
                />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Button variant="primary" size="lg" href={join.ctaHref} arrow>
                {join.ctaLabel}
              </Button>
              <IconLink href={`mailto:${join.email}`} label={join.email} />
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
