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
  // Where the row links to; must exist on the site
  href: string;
  imageSrc?: string;
  imageLabel: string;
}

// Spec key-value pair inside an engine card
export interface EngineSpec {
  label: string;
  value: string;
}

// Single engine generation card rendered in the Propulsion showcase
export interface EngineCard {
  name: string;
  status: "Foundation" | "Flown" | "In development";
  peakThrust: number;
  maxThrust: number;
  decimals: number;
  unit: string;
  thrustLabel: string;
  specs: readonly EngineSpec[];
  highlight?: string;
}

// Labeled part inside a subsystem SVG schematic
export interface SubsystemPart {
  id: string;
  label: string;
}

// Bullet point with a bold lead phrase inside a subsystem detail panel
export interface SubsystemBullet {
  lead: string;
  text: string;
}

// Single rocket subsystem item shared across overview cards and detail view
export interface SubsystemItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  figLabel: string;
  parts: readonly SubsystemPart[];
  bullets: readonly SubsystemBullet[];
}

export const homeContent = {
  meta: {
    title: "Team Agnipaksha",
    description:
      "Team Agnipaksha is the student rocketry and aerospace engineering team at VIT Bhopal University.",
  },
  nav: {
    brandLabel: "Team Agnipaksha",
    // Team name shown right after the navbar logo
    brandWordmark: "AGNIPAKSHA",
    // Path to the circular team emblem saved in public/images/home/
    brandLogoSrc: "/images/home/team logo.jpeg",
    homeAriaLabel: "Team Agnipaksha home",
    openMenuAriaLabel: "Open navigation menu",
    closeMenuAriaLabel: "Close navigation menu",
    primaryAriaLabel: "Primary navigation",
    mobileAriaLabel: "Mobile navigation",
    links: [
      { label: "Home", href: "/" },
      {
        label: "Projects",
        href: "/projects",
        children: [
          { label: "Rockets", href: "/projects" },
          { label: "Motors", href: "/projects/motors" },
          { label: "Engines", href: "/projects/engines" },
          { label: "Payload", href: "/projects/payload" },
        ],
      },
      { label: "Sponsors", href: "/sponsors" },
      { label: "Members", href: "/members" },
      { label: "Contact Us", href: "/contact" },
    ] satisfies readonly NavItem[],
  },
  hero: {
    // Commented out so the small team name eyebrow does not show above the headline
    // heroLabel: "[Team Name]",
    heroHeadline: "MEET",
    // Displayed on the second line in blue right below heroHeadline
    heroHighlight: "AGNIPAKSHA",
    heroSubline: "STUDENT ROCKETRY TEAM",
    ctaLabel: "Explore",
    ctaHref: "#log",
    scrollLabel: "Scroll",
    scrollHref: "#mission",
    scrollAriaLabel: "Scroll to mission and vision",
    // Hero background slides pointing to the photos saved in public/images/home/
    heroSlides: [
      {
        label: "Hero Image 1",
        src: "/images/home/WhatsApp Image 2026-12-30 at 18.34.04.jpeg",
        alt: "Team Agnipaksha rocketry showcase 1",
      },
      {
        label: "Hero Image 2",
        src: "/images/home/WhatsApp Image 2026-12-30 at 18.34.05.jpeg",
        alt: "Team Agnipaksha rocketry showcase 2",
      },
      {
        label: "Hero Image 3",
        src: "/images/home/WhatsApp Image 2026-12-30 at 18.34.05 (1).jpeg",
        alt: "Team Agnipaksha rocketry showcase 3",
      },
      {
        label: "Hero Image 4",
        src: "/images/home/WhatsApp Image 2026-12-30 at 18.34.05 (2).jpeg",
        alt: "Team Agnipaksha rocketry showcase 4",
      },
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
    eyebrow: "2026 season",
    title: "Mission *Log*",
    subtitle: "Where our engines and rockets have competed.",
    arenas: [
      {
        name: "Race 2 Space",
        location: "United Kingdom",
        description:
          "An international propulsion competition where student teams design, build, and hot-fire their own rocket engines.",
      },
      {
        name: "Latin American Space Challenge",
        location: "Iacanga, Brazil",
        description:
          "LASC is an international competition where student teams launch the rockets and satellites they have built.",
      },
    ],
    columns: ["Date", "Vehicle", "Competition", "Result"],
    rows: [
      {
        slug: "hype",
        href: "#engine",
        year: "July 2026",
        vehicle: "HyPE",
        competition: "Race 2 Space",
        rank: "1st in India and Asia",
        note: "8th in the world",
        tier: "best",
        imageLabel: "HyPE engine",
      },
      {
        slug: "lakshya-a3",
        href: "/projects#lakshya-a3",
        year: "September 2026",
        vehicle: "Lakshya A3",
        competition: "LASC",
        rank: "1st in India and Asia",
        note: "14th in the world",
        tier: "best",
        imageSrc: "/models/lakshya-a3-landscape.webp",
        imageLabel: "Lakshya A3",
      },
    ] satisfies readonly MissionLogRow[],
    legend: [
      { tier: "best" as const, label: "Best results: top 5 or national first" },
      { tier: "mid" as const, label: "Mid-table: top 10 or regional best" },
    ],
  },
  engineShowcase: {
    eyebrow: "Propulsion",
    title: "Inside *HyPE* our first Hybrid engine",
    subtitle: "[Engine subtitle]",
    // Place real static-fire .webm / .mp4 / poster files inside public/videos/ and set their paths below
    video: {
      webmSrc: undefined as string | undefined,
      // Temporary test video for verifying scroll-based playback in #engine
      mp4Src: "/videos/engine-test.mp4" as string | undefined,
      posterSrc: undefined as string | undefined,
      aspectRatio: "21 / 8",
      label: "Static fire",
      propellants: "[Propellants]",
    },
    cards: [
      {
        name: "[Engine 1]",
        status: "Foundation",
        peakThrust: 1.5,
        maxThrust: 4,
        decimals: 1,
        unit: "kN",
        thrustLabel: "PEAK THRUST",
        specs: [
          { label: "Burn time", value: "[Burn time 1]" },
          { label: "Role", value: "[Role 1]" },
        ],
      },
      {
        name: "[Engine 2]",
        status: "Flown",
        peakThrust: 2.5,
        maxThrust: 4,
        decimals: 1,
        unit: "kN",
        thrustLabel: "PEAK THRUST",
        specs: [
          { label: "Burn time", value: "[Burn time 2]" },
          { label: "Impulse", value: "[Impulse 2]" },
          { label: "Role", value: "[Role 2]" },
        ],
      },
      {
        name: "[Engine 3]",
        status: "In development",
        peakThrust: 4,
        maxThrust: 4,
        decimals: 0,
        unit: "kN",
        thrustLabel: "PEAK THRUST",
        specs: [
          { label: "Burn time", value: "[Burn time 3]" },
          { label: "Impulse", value: "[Impulse 3]" },
          { label: "Build", value: "[Build 3]" },
          { label: "Alloy", value: "[Alloy 3]" },
        ],
        highlight: "[Achievement highlight]",
      },
    ] satisfies readonly EngineCard[],
  },
  subsystems: {
    eyebrow: "Vehicle systems",
    title: "Rocket *subsystems*",
    subtitle: "[Subsystems subtitle]",
    closeLabel: "All systems",
    items: [
      {
        id: "aerostructure",
        number: "01",
        name: "Aerostructure",
        tagline: "[Aerostructure tagline]",
        figLabel: "FIG. 01 / AEROSTRUCTURE",
        parts: [
          { id: "part-1", label: "[Part 1]" },
          { id: "part-2", label: "[Part 2]" },
          { id: "part-3", label: "[Part 3]" },
          { id: "part-4", label: "[Part 4]" },
        ],
        bullets: [
          { lead: "[Key term 1]", text: "[Bullet text 1]" },
          { lead: "[Key term 2]", text: "[Bullet text 2]" },
          { lead: "[Key term 3]", text: "[Bullet text 3]" },
        ],
      },
      {
        id: "propulsion",
        number: "02",
        name: "Propulsion",
        tagline: "[Propulsion tagline]",
        figLabel: "FIG. 02 / PROPULSION",
        parts: [
          { id: "part-1", label: "[Part 1]" },
          { id: "part-2", label: "[Part 2]" },
          { id: "part-3", label: "[Part 3]" },
          { id: "part-4", label: "[Part 4]" },
        ],
        bullets: [
          { lead: "[Key term 1]", text: "[Bullet text 1]" },
          { lead: "[Key term 2]", text: "[Bullet text 2]" },
          { lead: "[Key term 3]", text: "[Bullet text 3]" },
        ],
      },
      {
        id: "avionics",
        number: "03",
        name: "Avionics",
        tagline: "[Avionics tagline]",
        figLabel: "FIG. 03 / AVIONICS",
        parts: [
          { id: "part-1", label: "[Part 1]" },
          { id: "part-2", label: "[Part 2]" },
          { id: "part-3", label: "[Part 3]" },
        ],
        bullets: [
          { lead: "[Key term 1]", text: "[Bullet text 1]" },
          { lead: "[Key term 2]", text: "[Bullet text 2]" },
          { lead: "[Key term 3]", text: "[Bullet text 3]" },
          { lead: "[Key term 4]", text: "[Bullet text 4]" },
        ],
      },
      {
        id: "ground-station",
        number: "04",
        name: "Ground station",
        tagline: "[Ground station tagline]",
        figLabel: "FIG. 04 / GROUND STATION",
        parts: [
          { id: "part-1", label: "[Part 1]" },
          { id: "part-2", label: "[Part 2]" },
          { id: "part-3", label: "[Part 3]" },
        ],
        bullets: [
          { lead: "[Key term 1]", text: "[Bullet text 1]" },
          { lead: "[Key term 2]", text: "[Bullet text 2]" },
          { lead: "[Key term 3]", text: "[Bullet text 3]" },
        ],
      },
      {
        id: "recovery",
        number: "05",
        name: "Recovery",
        tagline: "[Recovery tagline]",
        figLabel: "FIG. 05 / RECOVERY",
        parts: [
          { id: "part-1", label: "[Part 1]" },
          { id: "part-2", label: "[Part 2]" },
          { id: "part-3", label: "[Part 3]" },
        ],
        bullets: [
          { lead: "[Key term 1]", text: "[Bullet text 1]" },
          { lead: "[Key term 2]", text: "[Bullet text 2]" },
          { lead: "[Key term 3]", text: "[Bullet text 3]" },
        ],
      },
      {
        id: "payload",
        number: "06",
        name: "Payload",
        tagline: "[Payload tagline]",
        figLabel: "FIG. 06 / PAYLOAD",
        parts: [
          { id: "part-1", label: "[Part 1]" },
          { id: "part-2", label: "[Part 2]" },
          { id: "part-3", label: "[Part 3]" },
        ],
        bullets: [
          { lead: "[Key term 1]", text: "[Bullet text 1]" },
          { lead: "[Key term 2]", text: "[Bullet text 2]" },
          { lead: "[Key term 3]", text: "[Bullet text 3]" },
        ],
      },
    ] satisfies readonly SubsystemItem[],
  },
  sponsorPitch: {
    eyebrow: "Partners",
    title: "Why sponsor *us*",
    subtitle: "[Sponsor tagline]",
    cards: [
      { number: "01", title: "Brand visibility", body: "[Sponsor reason 1]" },
      {
        number: "02",
        title: "Industry leadership",
        body: "[Sponsor reason 2]",
      },
      { number: "03", title: "Talent pipeline", body: "[Sponsor reason 3]" },
      { number: "04", title: "Recognition", body: "[Sponsor reason 4]" },
    ],
    primaryCtaLabel: "Partner with us",
    primaryCtaHref: "/contact",
    secondaryCtaLabel: "Our sponsors",
    secondaryCtaHref: "/sponsors",
  },
  outreach: {
    eyebrow: "Outreach",
    title: "Spreading STEM *knowledge*",
    items: [
      { number: "01", title: "Junior high schools", body: "[Outreach text 1]" },
      { number: "02", title: "STEM events", body: "[Outreach text 2]" },
      { number: "03", title: "Recruitment drives", body: "[Outreach text 3]" },
    ],
  },
  aboutFaq: {
    eyebrow: "About",
    title: "About [Team Name] *Rocketry*",
    items: [
      { id: "faq-1", question: "What is the team?", answer: "[Answer text 1]" },
      {
        id: "faq-2",
        question: "How does the team compete?",
        answer: "[Answer text 2]",
      },
      {
        id: "faq-3",
        question: "Which rockets have been built?",
        answer: "[Answer text 3]",
      },
      {
        id: "faq-4",
        question: "What engines and motors are built?",
        answer: "[Answer text 4]",
      },
      {
        id: "faq-5",
        question: "What avionics and payloads are developed?",
        answer: "[Answer text 5]",
      },
      {
        id: "faq-6",
        question: "Which competitions does the team enter?",
        answer: "[Answer text 6]",
      },
      {
        id: "faq-7",
        question: "How can someone join, sponsor, or contact?",
        answer: "[Answer text 7]",
      },
    ],
  },
  ctaBand: {
    statementLead: "Don't just watch history.",
    statementAccent: "Become a part of it.",
    ctaLabel: "Get in touch",
    ctaHref: "/contact",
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
    brandLabel: "Team Agnipaksha",
    // Reuse the circular team emblem in the footer brand block
    brandLogoSrc: "/images/home/team logo.jpeg",
    description: "[Footer Description]",
    exploreHeading: "Explore",
    exploreAriaLabel: "Footer navigation",
    exploreLinks: [
      { label: "Projects", href: "/projects" },
      { label: "Motors", href: "/projects/motors" },
      { label: "Engines", href: "/projects/engines" },
      { label: "Payload", href: "/projects/payload" },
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
