import { l509Model } from "@/content/l509";
import { lakshyaA3Model } from "@/content/lakshya-a3";

export type ProjectCategory = "rockets" | "motors" | "engines" | "payload";

// Single technical specification displayed in a project's spec grid
export interface ProjectSpec {
  label: string;
  value: string;
  unit?: string;
}

// One labelled part of an interactive 3D model; id matches the node names in the .glb
export interface ProjectModelPart {
  id: string;
  name: string;
  quantity: number;
  size: string;
  material?: string;
  description: string;
}

// Which exploded-view choreography a model uses (see src/lib/rocket-viewer/explode.ts)
export type ProjectModelLayout = "rocket" | "motor";

// Interactive exploded model shown instead of the project photo
export interface ProjectModel {
  layout: ProjectModelLayout;
  src: string;
  posterLandscape: string;
  posterPortrait: string;
  parts: readonly ProjectModelPart[];
}

// Reusable data shape for every Rocket, Motor, Engine, and Payload entry
export interface ProjectItem {
  id: string;
  slug: string;
  category: ProjectCategory;
  name: string;
  year: string;
  status: string;
  tagline: string;
  description: string;
  specs: readonly ProjectSpec[];
  highlights: readonly string[];
  imageSrc?: string;
  imageLabel: string;
  model?: ProjectModel;
}

export interface ProjectCategoryMeta {
  id: ProjectCategory;
  label: string;
  href: string;
  title: string;
  subtitle: string;
}

export const projectCategories: readonly ProjectCategoryMeta[] = [
  {
    id: "rockets",
    label: "Rockets",
    href: "/projects",
    title: "*Rockets*",
    subtitle: "[Rockets category subtitle]",
  },
  {
    id: "motors",
    label: "Motors",
    href: "/projects/motors",
    title: "*Motors*",
    subtitle: "[Motors category subtitle]",
  },
  {
    id: "engines",
    label: "Engines",
    href: "/projects/engines",
    title: "*Engines*",
    subtitle: "[Engines category subtitle]",
  },
  {
    id: "payload",
    label: "Payload",
    href: "/projects/payload",
    title: "*Payload*",
    subtitle: "[Payload category subtitle]",
  },
] as const;

// To add a 2nd rocket, motor, engine, or payload, copy-paste one object below
// and replace its id, slug, name, imageSrc, specs, and highlights.
export const projectItems: readonly ProjectItem[] = [
  {
    id: "lakshya-a3",
    slug: "lakshya-a3",
    category: "rockets",
    name: "Lakshya A3",
    year: "2026",
    status: "Latest rocket",
    tagline: "1.9 metres tall, four fins, one six-grain solid motor.",
    description:
      "Lakshya A3 is our most recent rocket. This model comes straight from the team's CAD assembly, so every part has its real shape and position. Explode it to slide the motor out of the airframe and see what is inside.",
    specs: [
      { label: "Length", value: "1886", unit: "mm" },
      { label: "Airframe diameter", value: "92", unit: "mm" },
      { label: "Width across fins", value: "194", unit: "mm" },
      { label: "Motor", value: "L509" },
    ],
    highlights: [
      "Two-piece E-glass airframe joined by a stepped collar",
      "Four fins slotted into the lower airframe",
      "Motor held in the middle by three centering rings",
    ],
    imageLabel: "Lakshya A3 rocket",
    model: lakshyaA3Model,
  },
  {
    id: "rocket-1",
    slug: "rocket-1",
    category: "rockets",
    name: "[Rocket 1]",
    year: "[Year 1]",
    status: "[Status]",
    tagline: "[Rocket 1 result or tagline]",
    description: "[Rocket 1 description]",
    specs: [
      { label: "Event", value: "[Event 1]" },
      { label: "Propulsion", value: "[Propulsion 1]" },
      { label: "Peak thrust", value: "[Value]", unit: "kN" },
      { label: "Burn time", value: "[Value]", unit: "s" },
    ],
    highlights: ["[Highlight 1]", "[Highlight 2]", "[Highlight 3]"],
    imageLabel: "[Image: rocket 1]",
  },
  {
    id: "l509",
    slug: "l509",
    category: "motors",
    name: "L509",
    year: "2026",
    status: "Solid motor",
    tagline: "The motor of Lakshya A3.",
    description:
      "L509 was the motor of our rocket Lakshya A3. Six propellant grains sit in a fibreglass liner inside an aluminium casing, with a bulkhead closing the front and a nozzle at the back. Explode it to see how the parts fit together.",
    specs: [
      { label: "Class", value: "L" },
      { label: "Length", value: "882", unit: "mm" },
      { label: "Casing diameter", value: "84", unit: "mm" },
      { label: "Propellant grains", value: "6" },
    ],
    highlights: [
      "Powered Lakshya A3",
      "Six identical grains, each 120 mm long",
      "Slides out of the rocket as one piece",
    ],
    imageLabel: "L509 solid motor",
    model: l509Model,
  },
  {
    id: "engine-1",
    slug: "engine-1",
    category: "engines",
    name: "[Engine 1]",
    year: "[Year 1]",
    status: "[Status]",
    tagline: "[Engine 1 tagline]",
    description: "[Engine 1 description]",
    specs: [
      { label: "Propellants", value: "[Propellants]" },
      { label: "Peak thrust", value: "[Value]", unit: "kN" },
      { label: "Burn time", value: "[Value]", unit: "s" },
    ],
    highlights: ["[Highlight 1]", "[Highlight 2]"],
    imageLabel: "[Image: engine 1]",
  },
  {
    id: "payload-1",
    slug: "payload-1",
    category: "payload",
    name: "[Payload 1]",
    year: "[Year 1]",
    status: "[Status]",
    tagline: "[Payload 1 tagline]",
    description: "[Payload 1 description]",
    specs: [
      { label: "Form factor", value: "[Form factor]" },
      { label: "Mission", value: "[Mission]" },
      { label: "Telemetry", value: "[Telemetry]" },
    ],
    highlights: ["[Highlight 1]", "[Highlight 2]"],
    imageLabel: "[Image: payload 1]",
  },
];

// Filter projects by category so each route stays clean and data-driven
export function getProjectsByCategory(
  category: ProjectCategory
): readonly ProjectItem[] {
  return projectItems.filter((item) => item.category === category);
}
