// Single team member entry rendered inside MemberCard
export interface Member {
  id: string;
  name: string;
  role: string;
  batch: string;
  bio: string;
  photoSrc?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  email?: string;
}

// Section containing 1 distinct Head and 5 or more normal members
export interface MemberGroup {
  id: string;
  eyebrow: string;
  title: string;
  head: Member;
  members: readonly Member[];
}

// Helper to create 5 consistent placeholder member slots with batch and testable links
function createMemberSlots(prefix: string): readonly Member[] {
  return [1, 2, 3, 4, 5].map((n) => ({
    id: `${prefix}-${n}`,
    name: `[Member Name ${n}]`,
    role: "[Role]",
    batch: "2026",
    bio: "[Short bio]",
    linkedinUrl: "https://www.linkedin.com/company/agnipaksha",
    instagramUrl:
      "https://www.instagram.com/agnipaksha?jplx=MXFmeHQ3MnAxejd3Nw==",
    email: "agnipaksha.vitbhopal@gmail.com",
  }));
}

export const membersContent = {
  meta: {
    title: "Members | Team Agnipaksha",
    description:
      "Meet the student engineers and subsystem leads behind Team Agnipaksha.",
  },
  header: {
    eyebrow: "[Team Name] / Team",
    title: "*Members*",
    subtitle: "[Members Intro]",
    backHref: "/",
    backLabel: "Back to home",
  },
  teamLeadSection: {
    id: "lead",
    eyebrow: "Leadership",
    title: "Team *lead*",
    member: {
      id: "team-lead",
      name: "[Team Lead Name]",
      role: "Team Lead",
      batch: "2026",
      bio: "[Short bio]",
      photoSrc: undefined,
      linkedinUrl: undefined,
    } satisfies Member,
  },
  groups: [
    {
      id: "propulsion",
      eyebrow: "01",
      title: "*Propulsion*",
      head: {
        id: "propulsion-head",
        name: "[Head Name]",
        role: "Head",
        batch: "2026",
        bio: "[Short bio]",
      },
      members: createMemberSlots("propulsion"),
    },
    {
      id: "simulations",
      eyebrow: "02",
      title: "*Simulations*",
      head: {
        id: "simulations-head",
        name: "[Head Name]",
        role: "Head",
        batch: "2026",
        bio: "[Short bio]",
      },
      members: createMemberSlots("simulations"),
    },
    {
      id: "avionics",
      eyebrow: "03",
      title: "*Avionics*",
      head: {
        id: "avionics-head",
        name: "[Head Name]",
        role: "Head",
        batch: "2026",
        bio: "[Short bio]",
      },
      members: createMemberSlots("avionics"),
    },
    {
      id: "structures-aerodynamics",
      eyebrow: "04",
      title: "Structures and *Aerodynamics*",
      head: {
        id: "structures-head",
        name: "[Head Name]",
        role: "Head",
        batch: "2026",
        bio: "[Short bio]",
      },
      members: createMemberSlots("structures"),
    },
    {
      id: "software-groundstation",
      eyebrow: "05",
      title: "Software & *Groundstation*",
      head: {
        id: "software-head",
        name: "[Head Name]",
        role: "Head",
        batch: "2026",
        bio: "[Short bio]",
      },
      members: createMemberSlots("software"),
    },
  ] satisfies readonly MemberGroup[],
} as const;
