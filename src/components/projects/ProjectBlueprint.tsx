import { RocketExplorer } from "@/components/projects/RocketExplorer";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectItem } from "@/content/projects";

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
          <div className="group overflow-hidden rounded-md border border-border">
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
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              {item.year}
            </span>
          </div>

          <h2 className="font-display text-2xl uppercase tracking-wide text-text md:text-4xl">
            {item.name}
          </h2>

          <p className="text-lg font-medium text-text">{item.tagline}</p>

          <p className="max-w-prose text-base leading-relaxed text-muted">
            {item.description}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.14}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <h3 className="mb-4 font-display text-xs uppercase tracking-widest text-muted">
              Mission data
            </h3>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {item.specs.map((spec) => (
                <div key={spec.label} className="border-t border-border pt-3">
                  <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 font-display text-sm text-text">
                    {spec.value}
                    {spec.unit ? ` ${spec.unit}` : ""}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="lg:col-span-5">
            <h3 className="mb-4 font-display text-xs uppercase tracking-widest text-muted">
              Highlights
            </h3>
            <ol className="space-y-3 text-sm leading-relaxed text-muted">
              {item.highlights.map((highlight, index) => (
                <li key={highlight} className="flex gap-3">
                  <span className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </Reveal>
    </article>
  );
}
