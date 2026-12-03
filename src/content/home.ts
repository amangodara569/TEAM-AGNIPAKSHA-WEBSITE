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

// Single competition row rendered inside the Mission Log table
export interface MissionLogRow {
  slug: string;
  year: string;
  vehicle: string;
  competition: string;
  rank: string;
  note: string;
  tier: "best" | "mid";
  imageLabel: string;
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
      { label: "Sponsors", href: "/sponsors" },
      { label: "Members", href: "#members" },
      { label: "Contact Us", href: "/contact" },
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
  missionLog: {
    eyebrow: "Since [Year]",
    title: "Mission *Log*",
    subtitle: "[Mission log subtitle]",
    arenas: [
      {
        name: "[Competition 1 name]",
        location: "[Location 1]",
        description: "[Competition 1 description]",
      },
      {
        name: "[Competition 2 name]",
        location: "[Location 2]",
        description: "[Competition 2 description]",
      },
    ],
    columns: ["Year", "Vehicle", "Competition", "Result"],
    rows: [
      {
        slug: "rocket-1",
        year: "[Year 1]",
        vehicle: "[Rocket 1]",
        competition: "[Competition 1 · teams count]",
        rank: "[Rank 1]",
        note: "[World/Asia note]",
        tier: "best",
        imageLabel: "[Image: rocket 1]",
      },
      {
        slug: "rocket-2",
        year: "[Year 2]",
        vehicle: "[Rocket 2]",
        competition: "[Competition 2 · teams count]",
        rank: "[Rank 2]",
        note: "[World/Asia note]",
        tier: "mid",
        imageLabel: "[Image: rocket 2]",
      },
      {
        slug: "rocket-3",
        year: "[Year 3]",
        vehicle: "[Rocket 3]",
        competition: "[Competition 3 · teams count]",
        rank: "[Rank 3]",
        note: "[World/Asia note]",
        tier: "best",
        imageLabel: "[Image: rocket 3]",
      },
    ] satisfies readonly MissionLogRow[],
    legend: [
      { tier: "best" as const, label: "Best results: top 5 or national first" },
      { tier: "mid" as const, label: "Mid-table: top 10 or regional best" },
    ],
  },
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
  footer: {
    brandLabel: "[Team Logo]",
    description: "[Footer Description]",
    exploreHeading: "Explore",
    exploreAriaLabel: "Footer navigation",
    exploreLinks: [
      { label: "Projects", href: "#projects" },
      { label: "Motors", href: "#motors" },
      { label: "Engines", href: "#engines" },
      { label: "Payload", href: "#payload" },
      { label: "Journal", href: "/blog" },
      { label: "Sponsors", href: "/sponsors" },
      { label: "Members", href: "/members" },
    ],
    contactHeading: "Contact",
    email: "agnipaksha.vitbhopal@gmail.com",
    contactFormLabel: "Contact form",
    contactFormHref: "/contact",
    followHeading: "Follow",
    followLinks: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/agnipaksha?jplx=MXFmeHQ3MnAxejd3Nw==",
      },
      {
        label: "YouTube",
        href: "https://youtube.com/@agnipaksha?si=60Gl4ACD_kGjd3I4",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/agnipaksha",
      },
    ],
    copyright: "© [Year] [Team Name]",
    wordmark: "AGNIPAKSHA",
    backToTopLabel: "Back to top",
  },
} as const;
