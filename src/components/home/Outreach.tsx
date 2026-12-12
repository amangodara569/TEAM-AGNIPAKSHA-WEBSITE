import { Container } from "@/components/ui/Container";
import { NumberedItem } from "@/components/ui/NumberedItem";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

// STEM Outreach section with 3 numbered community blocks
export function Outreach() {
  const { eyebrow, title, items } = homeContent.outreach;

  return (
    <Section id="outreach" tone="base" belowFold className="border-t border-border">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.number} delay={0.12 * index}>
              <NumberedItem
                number={item.number}
                title={item.title}
                body={item.body}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
