import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { NumberedItem } from "@/components/ui/NumberedItem";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

// Why Sponsor Us section with 4 numbered pitch cards and partner CTAs
export function SponsorPitch() {
  const {
    eyebrow,
    title,
    subtitle,
    cards,
    primaryCtaLabel,
    primaryCtaHref,
    secondaryCtaLabel,
    secondaryCtaHref,
  } = homeContent.sponsorPitch;

  return (
    <Section id="sponsor" tone="base" belowFold className="border-t border-border">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <Reveal key={card.number} delay={0.08 * index}>
              <NumberedItem
                number={card.number}
                title={card.title}
                body={card.body}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button variant="primary" size="lg" href={primaryCtaHref} arrow>
              {primaryCtaLabel}
            </Button>
            <Button variant="secondary" size="lg" href={secondaryCtaHref}>
              {secondaryCtaLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
