// Single stat chip displayed inside a post card or post body
export interface PostStat {
  value: string;
  unit: string;
  label: string;
}

// Structured content block for rendering full blog post bodies
export type PostBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "image"; label: string; caption?: string; aspectRatio?: string }
  | { type: "stats"; items: readonly PostStat[] }
  | { type: "list"; items: readonly string[] }
  | { type: "quote"; text: string; attribution?: string };

// Shape of a single journal / blog post shared across Home and /blog
export interface Post {
  slug: string;
  number: string;
  category: string;
  tag: string;
  title: string;
  excerpt: string;
  imageLabel?: string;
  stats?: readonly PostStat[];
  body: readonly PostBlock[];
}

// Placeholder posts matching the 7-card bento order and categories
const POSTS: readonly Post[] = [
  {
    slug: "post-1",
    number: "01",
    category: "Launch",
    tag: "[Year]",
    title: "[Post Title 1]",
    excerpt: "[Post excerpt 1]",
    imageLabel: "[Image: Launch vehicle]",
    body: [
      { type: "paragraph", text: "[Paragraph text 1]" },
      { type: "heading", text: "[Subheading 1]" },
      { type: "paragraph", text: "[Paragraph text 2]" },
      {
        type: "image",
        label: "[Image: Launch photo]",
        caption: "[Image caption 1]",
        aspectRatio: "16 / 9",
      },
      { type: "list", items: ["[List item 1]", "[List item 2]"] },
    ],
  },
  {
    slug: "post-2",
    number: "02",
    category: "Avionics",
    tag: "Flight computer",
    title: "[Post Title 2]",
    excerpt: "[Post excerpt 2]",
    imageLabel: "[Image: Flight computer]",
    body: [
      { type: "paragraph", text: "[Paragraph text 1]" },
      { type: "paragraph", text: "[Paragraph text 2]" },
      {
        type: "image",
        label: "[Image: Avionics PCB]",
        caption: "[Image caption 2]",
        aspectRatio: "16 / 9",
      },
      { type: "quote", text: "[Quote text]", attribution: "[Attribution]" },
    ],
  },
  {
    slug: "post-3",
    number: "03",
    category: "Ground systems",
    tag: "Control",
    title: "[Post Title 3]",
    excerpt: "[Post excerpt 3]",
    imageLabel: "[Image: Ground control]",
    body: [
      { type: "paragraph", text: "[Paragraph text 1]" },
      { type: "heading", text: "[Subheading 3]" },
      { type: "paragraph", text: "[Paragraph text 2]" },
      {
        type: "image",
        label: "[Image: Telemetry board]",
        caption: "[Image caption 3]",
        aspectRatio: "16 / 9",
      },
    ],
  },
  {
    slug: "post-4",
    number: "04",
    category: "Recovery",
    tag: "[Vehicle]",
    title: "[Post Title 4]",
    excerpt: "[Post excerpt 4]",
    imageLabel: "[Image: Recovery system]",
    stats: [
      { value: "[Stat Value]", unit: "cm", label: "main" },
      { value: "[Stat Value]", unit: "cm", label: "drogue" },
    ],
    body: [
      { type: "paragraph", text: "[Paragraph text 1]" },
      {
        type: "stats",
        items: [
          { value: "[Stat Value]", unit: "cm", label: "main" },
          { value: "[Stat Value]", unit: "cm", label: "drogue" },
        ],
      },
      { type: "paragraph", text: "[Paragraph text 2]" },
      {
        type: "image",
        label: "[Image: Dual parachute]",
        caption: "[Image caption 4]",
        aspectRatio: "16 / 9",
      },
    ],
  },
  {
    slug: "post-5",
    number: "05",
    category: "Payload",
    tag: "CubeSat",
    title: "[Post Title 5]",
    excerpt: "[Post excerpt 5]",
    imageLabel: "[Image: Payload module]",
    body: [
      { type: "paragraph", text: "[Paragraph text 1]" },
      { type: "heading", text: "[Subheading 5]" },
      { type: "paragraph", text: "[Paragraph text 2]" },
      {
        type: "image",
        label: "[Image: CubeSat payload]",
        caption: "[Image caption 5]",
        aspectRatio: "16 / 9",
      },
    ],
  },
  {
    slug: "post-6",
    number: "06",
    category: "Team",
    tag: "[Timeline]",
    title: "[Post Title 6]",
    excerpt: "[Post excerpt 6]",
    imageLabel: "[Image: Team journey]",
    body: [
      { type: "paragraph", text: "[Paragraph text 1]" },
      { type: "paragraph", text: "[Paragraph text 2]" },
      {
        type: "image",
        label: "[Image: Team photo]",
        caption: "[Image caption 6]",
        aspectRatio: "16 / 9",
      },
      { type: "list", items: ["[Milestone 1]", "[Milestone 2]"] },
    ],
  },
  {
    slug: "post-7",
    number: "07",
    category: "Payload",
    tag: "Experiments",
    title: "[Post Title 7]",
    excerpt: "[Post excerpt 7]",
    body: [
      { type: "paragraph", text: "[Paragraph text 1]" },
      { type: "heading", text: "[Subheading 7]" },
      { type: "paragraph", text: "[Paragraph text 2]" },
      {
        type: "image",
        label: "[Image: Payload test]",
        caption: "[Image caption 7]",
        aspectRatio: "16 / 9",
      },
    ],
  },
];

// Single fetch function so Phase 2 database queries can replace it without touching UI components
export function getPosts(): readonly Post[] {
  return POSTS;
}
