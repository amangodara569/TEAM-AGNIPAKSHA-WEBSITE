import { Hero } from "@/components/home/Hero";
import { MissionVision } from "@/components/home/MissionVision";

// Home page entry composing section components in order
export default function HomePage() {
  return (
    <main>
      <Hero />
      <MissionVision />
    </main>
  );
}
