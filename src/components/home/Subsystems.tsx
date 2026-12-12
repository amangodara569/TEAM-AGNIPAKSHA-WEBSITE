"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { BlockHeading } from "@/components/ui/BlockHeading";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { homeContent } from "@/content/home";

// Lazy-load below-the-fold SVG schematic animations to reduce initial mobile JS
const SubsystemSchematic = dynamic(
  () =>
    import("@/components/home/SubsystemSchematic").then(
      (mod) => mod.SubsystemSchematic
    ),
  { ssr: false }
);

// Rocket Subsystems section with 6-card overview, in-place detail view, and SVG schematics
export function Subsystems() {
  const { eyebrow, title, subtitle, closeLabel, items } =
    homeContent.subsystems;

  // Null means the 6-card overview grid is shown; a string id opens that subsystem detail view
  const [activeId, setActiveId] = useState<string | null>(null);

  const tabItems = items.map((item) => ({
    id: item.id,
    number: item.number,
    label: item.name,
    tagline: item.tagline,
  }));

  return (
    <Section id="subsystems" tone="base" belowFold>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </Reveal>

        <Reveal delay={0.1}>
          <Tabs
            items={tabItems}
            activeId={activeId}
            onChange={setActiveId}
            closeLabel={closeLabel}
            renderPreview={(tab) => (
              <SubsystemSchematic subsystemId={tab.id} previewOnly />
            )}
            renderPanel={(tab) => {
              const subsystem = items.find((item) => item.id === tab.id);
              if (!subsystem) return null;

              return (
                <div className="space-y-8">
                  <SubsystemSchematic
                    subsystemId={subsystem.id}
                    figLabel={subsystem.figLabel}
                    parts={subsystem.parts}
                  />

                  <div className="space-y-5">
                    <BlockHeading className="text-xl md:text-2xl">
                      {subsystem.tagline}
                    </BlockHeading>

                    <ul className="space-y-3">
                      {subsystem.bullets.map((bullet, index) => (
                        <Reveal key={bullet.lead} delay={0.08 * index}>
                          <li className="flex items-start gap-3 text-sm leading-relaxed text-muted md:text-base">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-0.5 w-3 shrink-0 bg-accent"
                            />
                            <span>
                              <strong className="font-semibold text-text">
                                {bullet.lead}
                              </strong>{" "}
                              {bullet.text}
                            </span>
                          </li>
                        </Reveal>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            }}
          />
        </Reveal>
      </Container>
    </Section>
  );
}
