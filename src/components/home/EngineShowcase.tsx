import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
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
  if (ratio >= 0.9) return "w-full";
  if (ratio >= 0.55) return "w-2/3";
  return "w-2/5";
}

// Propulsion showcase section with lazy static-fire video and 3 engine generation cards
export function EngineShowcase() {
  const { eyebrow, title, subtitle, video, cards } = homeContent.engineShowcase;
  const highlightNote = cards.find((card) => card.highlight)?.highlight;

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

        <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {cards.map((card, index) => {
            const isNextGen = card.status === "In development";
            const maxLabel = `${card.maxThrust} ${card.unit}`;

            return (
              <Reveal key={card.name} delay={0.12 * (index + 1)}>
                <Card
                  variant="interactive"
                  className={cn(
                    "flex h-full flex-col justify-between gap-6 rounded-none",
                    // Soft background highlight without orange box outline (was border-accent/50)
                    isNextGen && "bg-accent-soft"
                  )}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                    <h3 className="font-display text-xs uppercase tracking-widest text-text">
                      {card.name}
                    </h3>
                    <Badge tone={isNextGen ? "accent" : "muted"}>
                      {card.status}
                    </Badge>
                  </div>

                  <div>
                    <Stat
                      value={String(card.peakThrust)}
                      unit={card.unit}
                      label=""
                      countUp
                      decimals={card.decimals}
                    />

                    {/* Thrust bar comparing this engine against the 4 kN reference scale */}
                    <div className="mt-5 h-2 w-full bg-placeholder">
                      <div
                        className={cn(
                          "h-full",
                          getThrustBarWidth(card.peakThrust, card.maxThrust),
                          isNextGen ? "bg-accent" : "bg-text/60"
                        )}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
                      <span>{card.thrustLabel}</span>
                      <span>{maxLabel}</span>
                    </div>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
                    {card.specs.map((spec) => (
                      <div key={spec.label} className="contents">
                        <dt className="font-display text-xs uppercase tracking-widest text-muted">
                          {spec.label}
                        </dt>
                        <dd className="text-right text-text">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {highlightNote && (
          <Reveal delay={0.3}>
            <p className="mt-6 font-display text-xs uppercase tracking-widest text-accent">
              {highlightNote}
            </p>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
