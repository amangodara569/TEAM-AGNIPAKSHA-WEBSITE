import type { Metadata } from "next";
import { ProjectsShell } from "@/components/projects/ProjectsShell";

export const metadata: Metadata = {
  title: "Motors | Projects | Team Agnipaksha",
  description: "Explore solid rocket motors developed by Team Agnipaksha.",
  alternates: { canonical: "/projects/motors" },
};

// Motors showcase page (/projects/motors)
export default function MotorsPage() {
  return <ProjectsShell category="motors" />;
}
