import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

// About and FAQ section rendering 7 Q&A items in an accessible Accordion
export function AboutFaq() {
  const { eyebrow, title, items } = homeContent.aboutFaq;

  return (
    <Section id="about" tone="base" belowFold className="border-t border-border">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion items={items} className="max-w-4xl" />
        </Reveal>
      </Container>
    </Section>
  );
}
