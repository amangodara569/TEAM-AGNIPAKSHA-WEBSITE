import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";

// Final full-width Call-To-Action band immediately above the global Footer
export function CtaBand() {
  const { statementLead, statementAccent, ctaLabel, ctaHref } =
    homeContent.ctaBand;

  return (
    <Section tone="base" belowFold className="border-t border-border">
      <Container>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <h2
              aria-label={`${statementLead} ${statementAccent}`}
              className="max-w-2xl font-display text-3xl leading-tight uppercase tracking-wide text-text md:text-5xl"
            >
              <ScrambleText
                title={`${statementLead} *${statementAccent}*`}
              />
            </h2>

            <Button variant="primary" size="lg" href={ctaHref} arrow>
              {ctaLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
