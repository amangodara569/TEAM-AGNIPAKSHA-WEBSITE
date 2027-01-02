import { homeContent } from "@/content/home";

// Single sponsor entry inside a tier (kept empty until sponsors are added)
export interface SponsorItem {
  id: string;
  name: string;
  logoSrc: string;
  websiteUrl: string;
}

// Sponsor category tier displayed on /sponsors
export interface SponsorTier {
  id: string;
  number: string;
  name: string;
  items: readonly SponsorItem[];
}

// Benefit item displayed in the "Become a sponsor" section
export interface SponsorBenefit {
  number: string;
  title: string;
  body: string;
}

// Example item to add inside any tier's items array later:
// { id: "acme", name: "Acme Corp", logoSrc: "/imgs/sponsors/acme.png", websiteUrl: "https://acme.com" }

export const sponsorsContent = {
  meta: {
    title: "Sponsors | Team Agnipaksha",
    description: "Partner with Team Agnipaksha and support student rocketry.",
  },
  header: {
    eyebrow: "[Team Name] / Partners",
    title: "*Sponsors*",
    subtitle: "[Sponsors Subtitle]",
    backHref: "/",
    backLabel: "Back to home",
  },
  emptyTierMessage: "[Sponsor slots open]",
  tiers: [
    { id: "platinum", number: "01", name: "Platinum", items: [] },
    { id: "gold", number: "02", name: "Gold", items: [] },
    { id: "silver", number: "03", name: "Silver", items: [] },
    { id: "bronze", number: "04", name: "Bronze", items: [] },
    { id: "entry-level", number: "05", name: "Entry level", items: [] },
    { id: "mentors", number: "06", name: "Mentors", items: [] },
  ] as readonly SponsorTier[],
  join: {
    eyebrow: "Partner",
    title: "Become a *sponsor*",
    subtitle:
      "Building partnerships that advance experimental rocketry, propulsion research and aerospace innovation. Join Team Agnipaksha in developing the next generation of aerospace engineering talent through collaborative projects and international competitions.",
    // Reuse the homepage sponsor pitch cards so both pages stay in sync
    benefits: homeContent.sponsorPitch
      .cards satisfies readonly SponsorBenefit[],
    ctaLabel: "Partner with us",
    ctaHref: "/contact",
    email: "agnipaksha.vitbhopal@gmail.com",
  },
} as const;
