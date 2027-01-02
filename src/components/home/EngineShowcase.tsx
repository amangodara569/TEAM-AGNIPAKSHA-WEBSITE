import { Badge } from "@/components/ui/Badge";
import { BrandText } from "@/components/ui/BrandText";
import { Card } from "@/components/ui/Card";
import { ChemicalText } from "@/components/ui/ChemicalText";
import { Container } from "@/components/ui/Container";
import { OptimizedVideo } from "@/components/ui/OptimizedVideo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stat } from "@/components/ui/Stat";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/utils";

// Maps a thrust ratio (0..1) to a token-based Tailwind width class without inline styles
function getThrustBarWidth(peak: number, max: number): string {
  const ratio = max > 0 ? peak / max : 0;
  if (ratio >= 0.95) return "w-full";
  if (ratio >= 0.85) return "w-5/6";
  if (ratio >= 0.7) return "w-3/4";
  if (ratio >= 0.55) return "w-2/3";
  return "w-2/5";
}

// Propulsion showcase section with lazy static-fire video and 2 engine comparison cards
export function EngineShowcase() {
  const { eyebrow, title, subtitle, video, cards, achievementHighlight } =
    homeContent.engineShowcase;

  return (
    <Section id="engine" tone="base" belowFold>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </Reveal>

        <Reveal delay={0.08}>
          <OptimizedVideo
            webmSrc={video.webmSrc}
            mp4Src={video.mp4Src}
            posterSrc={video.posterSrc}
            aspectRatio={video.aspectRatio}
            label={video.label}
            caption={video.propellants}
            className="mb-2"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          {cards.map((card, index) => (
            <Reveal key={card.name} delay={0.12 * (index + 1)}>
              <Card
                variant="interactive"
                className="flex h-full flex-col justify-between gap-6"
              >
                <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                  <h3 className="font-display text-xs uppercase tracking-widest text-text">
                    <BrandText text={card.name} />
                  </h3>
                  <Badge tone="muted">{card.status}</Badge>
                </div>

                <div>
                  <Stat
                    value={card.peakThrust.toFixed(card.decimals)}
                    unit={card.unit}
                    label=""
                    countUp
                    decimals={card.decimals}
                  />

                  {/* Thrust bar comparing this engine against the reference peak scale */}
                  <div className="mt-5 h-2 w-full bg-placeholder">
                    <div
                      className={cn(
                        "h-full bg-text/60",
                        getThrustBarWidth(card.peakThrust, card.maxThrust)
                      )}
                    />
                  </div>

                  <div className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">
                    <span>{card.thrustLabel}</span>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
                  {card.specs.map((spec) => (
                    <div key={spec.label} className="contents">
                      <dt className="font-display text-xs uppercase tracking-widest text-muted">
                        {spec.label}
                      </dt>
                      <dd className="text-right text-text">
                        <ChemicalText text={spec.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </Reveal>
          ))}
        </div>

        {achievementHighlight && (
          <Reveal delay={0.3}>
            {/* Render achievement summary in clean readable light text with a subtle blue left accent bar */}
            <p className="mt-8 max-w-4xl border-l-2 border-hero-brand pl-4 text-sm leading-relaxed text-text/90 md:text-base">
              <ChemicalText text={achievementHighlight} />
            </p>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
