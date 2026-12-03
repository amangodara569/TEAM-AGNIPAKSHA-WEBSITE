export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: readonly NavSubItem[];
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
  setupPreview: {
    eyebrow: "STEP 01 / FOUNDATION",
    heading: "Team Agnipaksha",
    placeholderLabel: "HERO IMAGE 1",
  },
} as const;
