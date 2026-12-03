import { EngineShowcase } from "@/components/home/EngineShowcase";
import { Hero } from "@/components/home/Hero";
import { Journal } from "@/components/home/Journal";
import { Marquee } from "@/components/home/Marquee";
import { MissionLog } from "@/components/home/MissionLog";
import { MissionVision } from "@/components/home/MissionVision";
// import { Subsystems } from "@/components/home/Subsystems";

// Home page entry composing section components in order
export default function HomePage() {
  return (
    <main>
      <Hero />
      <MissionVision />
      <Journal />
      <Marquee />
      <MissionLog />
      <EngineShowcase />
      {/* <Subsystems /> */}
    </main>
  );
}
