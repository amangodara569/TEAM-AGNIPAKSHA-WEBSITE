import type { MetadataRoute } from "next";

// Web app manifest metadata for Team Agnipaksha.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Agnipaksha",
    short_name: "Agnipaksha",
    description:
      "Agnipaksha is the student rocketry and aerospace engineering team at VIT Bhopal University.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
  };
}
