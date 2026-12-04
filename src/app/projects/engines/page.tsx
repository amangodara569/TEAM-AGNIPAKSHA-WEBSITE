import type { Metadata } from "next";
import { ProjectsShell } from "@/components/projects/ProjectsShell";

export const metadata: Metadata = {
  title: "Engines | Projects | Team Agnipaksha",
  description:
    "Explore hybrid and liquid engines developed by Team Agnipaksha.",
  alternates: { canonical: "/projects/engines" },
};

// Engines showcase page (/projects/engines)
export default function EnginesPage() {
  return <ProjectsShell category="engines" />;
}
