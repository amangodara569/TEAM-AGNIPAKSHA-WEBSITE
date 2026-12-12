import { BlockHeading } from "@/components/ui/BlockHeading";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/utils";

// Mission and Vision section with layered image stack and staggered statement blocks
export function MissionVision() {
  const { eyebrow, title, images, blocks } = homeContent.missionVision;
  const [primaryImage, insetImage] = images;

  return (
    <Section id="mission" tone="base" belowFold>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center lg:gap-20">
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative mb-12 mr-4 max-w-md sm:mr-6 lg:mb-0 lg:mr-0 lg:max-w-none">
              <ImagePlaceholder
                label={primaryImage.label}
                aspectRatio={primaryImage.aspectRatio}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="rounded-none"
              />

              {/* Secondary inset photo overlapping the bottom-right corner */}
              <div className="absolute -right-4 -bottom-10 z-10 w-7/12 border border-border shadow-2xl ring-4 ring-bg sm:-right-6">
                <ImagePlaceholder
                  label={insetImage.label}
                  aspectRatio={insetImage.aspectRatio}
                  sizes="(max-width: 1024px) 55vw, 25vw"
                  className="rounded-none border-0"
                />
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-14 lg:col-span-7 lg:gap-24">
            {blocks.map((block, index) => (
              <Reveal
                key={block.heading}
                delay={0.12 * (index + 2)}
                className={cn(index === 1 && "lg:ml-16")}
              >
                <div className="space-y-6">
                  <BlockHeading>{block.heading}</BlockHeading>
                  <div className="space-y-5">
                    {block.paragraphs.map((text, pIndex) => (
                      <p
                        key={text}
                        className={cn(
                          "max-w-prose leading-relaxed",
                          pIndex === 0
                            ? "font-display text-base text-text md:text-lg"
                            : "text-sm text-muted md:text-base"
                        )}
                      >
                        {text}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
