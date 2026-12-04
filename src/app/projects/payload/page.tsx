import type { Metadata } from "next";
import { ProjectsShell } from "@/components/projects/ProjectsShell";

export const metadata: Metadata = {
  title: "Payload | Projects | Team Agnipaksha",
  description:
    "Explore scientific and CubeSat payloads built by Team Agnipaksha.",
  alternates: { canonical: "/projects/payload" },
};

// Payload showcase page (/projects/payload)
export default function PayloadPage() {
  return <ProjectsShell category="payload" />;
}
