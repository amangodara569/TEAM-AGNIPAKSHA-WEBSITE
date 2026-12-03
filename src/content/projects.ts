export type ProjectCategory = "rockets" | "motors" | "engines" | "payload";

// Single technical specification displayed in a project's spec grid
export interface ProjectSpec {
  label: string;
  value: string;
  unit?: string;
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
    id: "motor-1",
    slug: "motor-1",
    category: "motors",
    name: "[Motor 1]",
    year: "[Year 1]",
    status: "[Status]",
    tagline: "[Motor 1 tagline]",
    description: "[Motor 1 description]",
    specs: [
      { label: "Class", value: "[Class]" },
      { label: "Total impulse", value: "[Value]", unit: "Ns" },
      { label: "Propellant", value: "[Propellant]" },
    ],
    highlights: ["[Highlight 1]", "[Highlight 2]"],
    imageLabel: "[Image: motor 1]",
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
