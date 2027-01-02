import type { Metadata } from "next";
import { redirect } from "next/navigation";
// import { ProjectsShell } from "@/components/projects/ProjectsShell";

export const metadata: Metadata = {
  title: "Payload | Projects | Team Agnipaksha",
  description:
    "Explore scientific and CubeSat payloads built by Team Agnipaksha.",
  alternates: { canonical: "/projects/payload" },
};

// Redirect /projects/payload to /projects while the Payload section is temporarily hidden
export default function PayloadPage() {
  redirect("/projects");
  // return <ProjectsShell category="payload" />;
}
