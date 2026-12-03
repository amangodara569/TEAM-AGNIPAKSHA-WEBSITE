export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: readonly NavSubItem[];
}

// Single achievement entry rendered inside the horizontal marquee strip
export interface MarqueeItem {
  highlight: string;
  caption: string;
}

export const homeContent = {
  meta: {
    title: "Team Agnipaksha",
    description: "Team Agnipaksha website foundation.",
  },
  nav: {
    brandLabel: "[Team Logo]",
    homeAriaLabel: "Team Agnipaksha home",
    openMenuAriaLabel: "Open navigation menu",
    closeMenuAriaLabel: "Close navigation menu",
    primaryAriaLabel: "Primary navigation",
    mobileAriaLabel: "Mobile navigation",
    links: [
      { label: "Home", href: "/" },
      {
        label: "Projects",
        href: "#projects",
        children: [
          { label: "Rockets", href: "#rockets" },
          { label: "Motors", href: "#motors" },
          { label: "Engines", href: "#engines" },
          { label: "Payload", href: "#payload" },
        ],
      },
      { label: "Sponsors", href: "#sponsor" },
      { label: "Members", href: "#members" },
      { label: "Contact Us", href: "#contact" },
    ] satisfies readonly NavItem[],
  },
  hero: {
    heroLabel: "[Team Name]",
    heroHeadline: "[Hero Headline]",
    heroSubline: "[Hero Subline]",
    ctaLabel: "Explore",
    ctaHref: "#log",
    scrollLabel: "Scroll",
    scrollHref: "#mission",
    scrollAriaLabel: "Scroll to mission and vision",
    heroSlides: [
      { label: "Hero Image 1" },
      { label: "Hero Image 2" },
      { label: "Hero Image 3" },
      { label: "Hero Image 4" },
      { label: "Hero Image 5" },
      { label: "Hero Image 6" },
    ],
  },
  missionVision: {
    eyebrow: "Who we are",
    title: "Mission & *Vision*",
    images: [
      { label: "[Image: team watching launch]", aspectRatio: "4 / 5" },
      { label: "[Image: team group photo]", aspectRatio: "4 / 3" },
    ],
    blocks: [
      {
        heading: "Mission",
        paragraphs: ["[Mission text 1]", "[Mission text 2]"],
      },
      {
        heading: "Vision",
        paragraphs: ["[Vision text 1]", "[Vision text 2]"],
      },
    ],
  },
  journal: {
    eyebrow: "Journal",
    title: "Notes from the *build*",
    allPostsLabel: "All posts",
    allPostsHref: "/blog",
  },
  marquee: [
    { highlight: "[Rank 1]", caption: "[Event · Rocket 1]" },
    { highlight: "[Rank 2]", caption: "[Event · Rocket 2]" },
    { highlight: "[Rank 3]", caption: "[Event · Rocket 3]" },
    { highlight: "[Rank 4]", caption: "[Event · Rocket 4]" },
    { highlight: "[Rank 5]", caption: "[Event · Rocket 5]" },
  ] satisfies readonly MarqueeItem[],
  blog: {
    meta: {
      title: "Journal | Team Agnipaksha",
      description: "Short write-ups on the systems we design, test, and fly.",
    },
    eyebrow: "[Team Name] / Journal",
    title: "Notes from the *build*",
    subtitle: "[Journal page subtitle]",
    backHref: "/",
    backLabel: "Back to home",
    backToTopLabel: "Back to top",
  },
} as const;
