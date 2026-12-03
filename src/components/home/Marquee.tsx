import { Marquee as MarqueeTrack } from "@/components/ui/Marquee";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";

// Home Achievements Marquee section immediately below Journal
export function Marquee() {
  return (
    <Section fullBleed className="py-0">
      <MarqueeTrack items={homeContent.marquee} />
    </Section>
  );
}
