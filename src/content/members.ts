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

// Edit Propulsion Lead details here (add photo under public/images/members/ and replace sample links)
export const propulsionLead: Member = {
  id: "propulsion-head",
  name: "Shreyas Hiregoudar",
  role: "Propulsion Lead",
  batch: "2024",
  bio: "kalwa ",
  photoSrc: undefined, // Add a file under public/images/members/ and set e.g. "/images/members/shreyas.webp"
  email: "shreyas.24bas10056@vitbhopal.ac.in",
  linkedinUrl: "https://www.linkedin.com/in/shreyas-hiregoudar-0958b22a0",
  instagramUrl: "https://www.instagram.com/shreyas.propulsion",
};
// Edit Simulations Lead details here (add photo under public/images/members/)
export const simulationsLead: Member = {
  id: "simulations-head",
  name: "Soham Choudhary",
  role: "Simulations Lead",
  batch: "2024",
  bio: "simulations leader ",
  photoSrc: undefined,
  email: "soham.24bas10028@vitbhopal.ac.in",
  linkedinUrl: "",
  instagramUrl: "",
};

// Edit Avionics Lead details here (add photo under public/images/members/)
export const avionicsLead: Member = {
  id: "avionics-head",
  name: "Kushagra Srivastava",
  role: "Avionics Lead",
  batch: "2024",
  bio: "clg email, linkedin, instagram not present",
  photoSrc: undefined,
  email: "kushagra.24bec10052@vitbhopal.ac.in",
  linkedinUrl: "",
  instagramUrl: "",
};

// Edit Structures and Aerodynamics Lead details here (add photo under public/images/members/)
export const structuresLead: Member = {
  id: "structures-head",
  name: "Anu",
  role: "Structures Lead",
  batch: "2024",
  bio: "clg email, linkedin, instagram not present",
  photoSrc: undefined,
  email: "anushka.24bas10056@vitbhopal.ac.in",
  linkedinUrl: "",
  instagramUrl: "",
};

// Edit Software & Groundstation Lead details here (add photo under public/images/members/)
export const softwareLead: Member = {
  id: "software-head",
  name: "Aman Godara",
  role: "Software & Groundstation Lead",
  batch: "2024",
  bio: "[Short bio]",
  photoSrc: undefined,
  email: undefined,
  linkedinUrl: undefined,
  instagramUrl: undefined,
};

export const membersContent = {
  meta: {
    title: "Members | Team Agnipaksha",
    description:
      "Meet the student engineers and subsystem leads behind Team Agnipaksha.",
  },
  header: {
    eyebrow: "[Team Name] / Team",
    title: "*Members*",
    subtitle:
      "Meet the engineers behind our projects. Our team brings together diverse technical disciplines, combining research, design, simulation, manufacturing and testing to develop advanced experimental rocketry systems.",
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
      head: propulsionLead,
      // Place real department members first, followed by remaining placeholder slots
      members: [
        {
          id: "propulsion-nishita-khadilkar",
          name: "Nishita Khadilkar",
          role: "Member",
          batch: "2025",
          bio: "[Short bio]",
          email: "nishita.25bas10081@vitbhopal.ac.in",
          linkedinUrl:
            "https://www.linkedin.com/in/nishita-khadilkar-42a389272",
          instagramUrl: "https://www.instagram.com/nishitakhadilkar",
        },
        {
          id: "propulsion-sagar-bhagwani",
          name: "Sagar Bhagwani",
          role: "Member",
          batch: "2024",
          bio: "[Short bio]",
          email: "sagar.24bas10013@vitbhopal.ac.in",
          linkedinUrl: "https://www.linkedin.com/in/sagar-bhagwani-a978b7342",
          instagramUrl: "https://www.instagram.com/sagar_pvt_1728",
        },
        ...createMemberSlots("propulsion").slice(2),
      ],
    },
    {
      id: "simulations",
      eyebrow: "02",
      title: "*Simulations*",
      head: simulationsLead,
      // Place real department members first, followed by remaining placeholder slots
      members: [
        {
          id: "simulations-harshvardhan-singh",
          name: "Harshvardhan Singh",
          role: "Member",
          batch: "2026",
          bio: "[Short bio]",
          email: "harshsingh.isb@gmail.com",
          linkedinUrl:
            "https://www.linkedin.com/in/harshvardhan-singh-aa9a5326a",
          instagramUrl: "https://www.instagram.com/real_harshu17",
        },
        ...createMemberSlots("simulations").slice(1),
      ],
    },
    {
      id: "avionics",
      eyebrow: "03",
      title: "*Avionics*",
      head: avionicsLead,
      // Place real department members first, followed by remaining placeholder slots
      members: [
        {
          id: "avionics-madhu-sah",
          name: "Madhu",
          role: "Member",
          batch: "2026",
          bio: "[Short bio]",
          linkedinUrl: "https://www.linkedin.com/in/madhu-sah-67b478380",
          instagramUrl: "https://www.instagram.com/themadhusah",
        },
        ...createMemberSlots("avionics").slice(1),
      ],
    },
    {
      id: "structures-aerodynamics",
      eyebrow: "04",
      title: "Structures and *Aerodynamics*",
      head: structuresLead,
      // Place real department members first, followed by remaining placeholder slots
      members: [
        {
          id: "structures-tanishq-loharuka",
          name: "Tanishq Loharuka",
          role: "Member",
          batch: "2025",
          bio: "[Short bio]",
          email: "tanishq.25bme10004@vitbhopal.ac.in",
          linkedinUrl: "https://www.linkedin.com/in/tanishqloharuka606825362",
          instagramUrl: "https://www.instagram.com/tanishqloharuka",
        },
        {
          id: "structures-yash-rane",
          name: "Yash Rane",
          role: "Member",
          batch: "2025",
          bio: "[Short bio]",
          email: "yash.25bas10042@vitbhopal.ac.in",
          linkedinUrl: "https://www.linkedin.com/in/raneyash21/",
          instagramUrl: "https://www.instagram.com/yashr4ne/",
        },
        {
          id: "structures-uttam-savaliya",
          name: "Uttam Savaliya",
          role: "Member",
          batch: "2026",
          bio: "[Short bio]",
          linkedinUrl: "https://www.linkedin.com/in/uttam-savaliya-3b0839378",
          instagramUrl: "https://www.instagram.com/uttam_savaliya_07_",
        },
        ...createMemberSlots("structures").slice(3),
      ],
    },
    {
      id: "software-groundstation",
      eyebrow: "05",
      title: "Software & *Groundstation*",
      head: softwareLead,
      // Place real department members first, followed by remaining placeholder slots
      members: [
        {
          id: "software-kalash-srivastava",
          name: "Kalash Srivastava",
          role: "Member",
          batch: "2026",
          bio: "[Short bio]",
          linkedinUrl:
            "https://www.linkedin.com/in/kalash-srivastava-75a848426",
          email: "kalash.26bce10792@vitbhopal.ac.in",
        },
        ...createMemberSlots("software").slice(1),
      ],
    },
  ] satisfies readonly MemberGroup[],
} as const;
