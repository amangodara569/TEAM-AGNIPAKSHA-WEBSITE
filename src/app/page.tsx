import { AboutFaq } from "@/components/home/AboutFaq";
import { CtaBand } from "@/components/home/CtaBand";
import { EngineShowcase } from "@/components/home/EngineShowcase";
import { Hero } from "@/components/home/Hero";
import { Journal } from "@/components/home/Journal";
import { Marquee } from "@/components/home/Marquee";
import { MissionLog } from "@/components/home/MissionLog";
import { MissionVision } from "@/components/home/MissionVision";
import { Outreach } from "@/components/home/Outreach";
import { SponsorPitch } from "@/components/home/SponsorPitch";
import { Subsystems } from "@/components/home/Subsystems";
import { JsonLd } from "@/components/seo/JsonLd";
import { RouteTracker } from "@/components/tracking/RouteTracker";
import { homeContent } from "@/content/home";

// Home page entry composing all section components in exact layout order
export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeContent.aboutFaq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main>
      <JsonLd data={faqSchema} />
      <RouteTracker route="/" />
      <Hero />
      <MissionVision />
      <Journal />
      <Marquee />
      <MissionLog />
      <EngineShowcase />
      <Subsystems />
      <SponsorPitch />
      <Outreach />
      <AboutFaq />
      <CtaBand />
    </main>
  );
}
