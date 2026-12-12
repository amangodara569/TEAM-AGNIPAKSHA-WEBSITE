import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";
import { projectItems } from "@/content/projects";
import { cn } from "@/lib/utils";

// Mission Log section with 2 competition cards, 3 vehicle rows, and 2-dot legend
export function MissionLog() {
  const { eyebrow, title, subtitle, arenas, columns, rows, legend } =
    homeContent.missionLog;

  return (
    <Section id="log" tone="base" belowFold>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </Reveal>

        <div className="mb-10 grid grid-cols-1 gap-3 md:grid-cols-2">
          {arenas.map((arena, index) => (
            <Reveal key={arena.name} delay={0.08 * index}>
              <Card className="h-full space-y-3">
                <h3 className="font-display text-sm uppercase tracking-wide text-text">
                  {arena.name}
                </h3>
                <Badge tone="accent">{arena.location}</Badge>
                <p className="text-sm leading-relaxed text-muted">
                  {arena.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="border-t border-border">
          <div
            aria-hidden="true"
            className="hidden grid-cols-12 items-center gap-4 py-4 font-display text-xs uppercase tracking-widest text-muted md:grid"
          >
            <span className="col-span-2">{columns[0]}</span>
            <span className="col-span-3">{columns[1]}</span>
            <span className="col-span-3">{columns[2]}</span>
            <span className="col-span-4">{columns[3]}</span>
          </div>

          {rows.map((row, index) => {
            const hasProjectTarget = projectItems.some(
              (item) => item.id === row.slug
            );
            return (
              <Reveal key={row.slug} delay={0.08 * index}>
                <Link
                  href={hasProjectTarget ? `/projects#${row.slug}` : "/projects"}
                  className="group relative grid grid-cols-1 items-center gap-3 border-b border-border py-6 transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 hover:bg-surface/40 hover:after:scale-x-100 md:grid-cols-12 md:gap-4"
                >
                <span className="font-display text-xs tracking-widest text-muted transition-colors group-hover:text-text md:col-span-2">
                  {row.year}
                </span>

                <span className="font-display text-base uppercase tracking-wide text-text transition-transform duration-500 group-hover:translate-x-2 md:col-span-3 md:text-lg">
                  {row.vehicle}
                </span>

                <span className="text-sm text-muted md:col-span-3">
                  {row.competition}
                </span>

                <div className="flex items-center justify-between gap-4 md:col-span-4">
                  <div>
                    <span
                      className={cn(
                        "block font-display text-xl leading-none md:text-2xl",
                        row.tier === "best" ? "text-accent" : "text-text"
                      )}
                    >
                      {row.rank}
                    </span>
                    <span className="mt-1.5 block font-mono text-xs uppercase tracking-widest text-muted">
                      {row.note}
                    </span>
                  </div>

                  {/* Always show compact thumbnail on touch screens; hover-reveal on desktop */}
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-20 shrink-0 opacity-90 transition-opacity duration-500 md:w-28 md:opacity-0 md:group-hover:opacity-100">
                      <ImagePlaceholder
                        label={row.imageLabel}
                        aspectRatio="16 / 9"
                        sizes="112px"
                        className="rounded-none"
                      />
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 text-accent opacity-50 transition-all duration-300 group-hover:translate-x-1.5 group-hover:opacity-100"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 font-display text-xs uppercase tracking-widest text-muted">
            {legend.map((item) => (
              <span
                key={item.tier}
                className="inline-flex items-center gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 rounded-full",
                    item.tier === "best" ? "bg-accent" : "bg-muted"
                  )}
                />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
