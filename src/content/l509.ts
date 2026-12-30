import { lakshyaA3Model } from "@/content/lakshya-a3";
import type { ProjectModel } from "@/content/projects";

const MOTOR_PART_IDS = new Set([
  "casing",
  "bulkhead",
  "liner",
  "grain",
  "nozzle",
]);

// Exploded 3D model of L509, the motor of Lakshya A3. It reuses the rocket's part details,
// so a correction in lakshya-a3.ts shows up in both places.
export const l509Model: ProjectModel = {
  layout: "motor",
  src: "/models/l509.glb",
  posterLandscape: "/models/l509-landscape.webp",
  posterPortrait: "/models/l509-portrait.webp",
  parts: lakshyaA3Model.parts
    .filter((part) => MOTOR_PART_IDS.has(part.id))
    .map((part) =>
      part.id === "nozzle"
        ? {
            ...part,
            description:
              "Narrows and then widens the exhaust to speed it up. The exit cone extends 52 mm past the casing.",
          }
        : part
    ),
};
