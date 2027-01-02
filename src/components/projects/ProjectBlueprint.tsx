import { RocketExplorer } from "@/components/projects/RocketExplorer";
import { Badge } from "@/components/ui/Badge";
import { BrandText } from "@/components/ui/BrandText";
import { Card } from "@/components/ui/Card";
import { ChemicalText } from "@/components/ui/ChemicalText";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectItem } from "@/content/projects";

// Props for rendering a single project blueprint article
interface ProjectBlueprintProps {
  item: ProjectItem;
  priority?: boolean;
}

// Reusable blueprint component rendering any Rocket, Motor, Engine, or Payload entry
export function ProjectBlueprint({
  item,
  priority = false,
}: ProjectBlueprintProps) {
  return (
    <article id={item.slug} className="scroll-mt-28 space-y-8">
      <Reveal>
        {item.model ? (
          <RocketExplorer name={item.name} model={item.model} />
        ) : (
          <div className="group overflow-hidden rounded-md">
            <div className="hover-zoom-target">
              <ImagePlaceholder
                label={item.imageLabel}
                src={item.imageSrc}
                alt={item.name}
                aspectRatio="16 / 9"
                sizes="(max-width: 1024px) 100vw, 70vw"
                priority={priority}
                className="rounded-none border-0"
              />
            </div>
          </div>
        )}
      </Reveal>

      <Reveal delay={0.08}>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="accent">{item.status}</Badge>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--rank-cyan)]">
              {item.year}
            </span>
          </div>

          <h2 className="font-display text-2xl uppercase tracking-wide text-text md:text-4xl">
            <BrandText text={item.name} />
          </h2>

          <p className="text-lg font-medium text-text">
            <BrandText text={item.tagline} />
          </p>

          <p className="max-w-prose text-base leading-relaxed text-text/90">
            <BrandText text={item.description} />
          </p>
        </div>
      </Reveal>

      {/* Extra photo frame shown alongside 3D-model entries (e.g. Lakshya A3 photo slot) */}
      {(item.photoSrc || item.photoLabel) && (
        <Reveal delay={0.11}>
          <div className="group overflow-hidden rounded-md">
            <div className="hover-zoom-target">
              <ImagePlaceholder
                label={item.photoLabel ?? item.imageLabel}
                src={item.photoSrc}
                alt={item.name}
                aspectRatio="16 / 9"
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="rounded-none border-0"
              />
            </div>
          </div>
        </Reveal>
      )}

      <Reveal delay={0.14}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <h3 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest text-hero-brand">
              Mission data
            </h3>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {item.specs.map((spec) => (
                <div key={spec.label} className="border-t border-border pt-3">
                  <dt className="font-mono text-xs uppercase tracking-widest text-[var(--rank-cyan)]">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 font-display text-sm text-text">
                    <ChemicalText text={spec.value} />
                    {spec.unit && (
                      <span className="text-accent">{` ${spec.unit}`}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="lg:col-span-5">
            <h3 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest text-[var(--rank-gold)]">
              Highlights
            </h3>
            <ol className="space-y-3 text-sm leading-relaxed text-text/90">
              {item.highlights.map((highlight, index) => (
                <li key={highlight} className="flex gap-3">
                  <span className="font-mono text-xs font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <BrandText text={highlight} />
                  </span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </Reveal>
    </article>
  );
}
