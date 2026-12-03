import type { Metadata } from "next";
import { ProjectsShell } from "@/components/projects/ProjectsShell";

export const metadata: Metadata = {
  title: "Rockets | Projects | Team Agnipaksha",
  description: "Explore rockets designed, built, and flown by Team Agnipaksha.",
};

// Rockets showcase page (/projects), resolving /projects#rocket-1 links
export default function ProjectsPage() {
  return <ProjectsShell category="rockets" />;
}
