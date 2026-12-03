// Social link item rendered in the contact details block
export interface ContactSocial {
  label: string;
  href: string;
}

export const contactContent = {
  meta: {
    title: "Contact Us | Team Agnipaksha",
    description:
      "Reach out to Team Agnipaksha for sponsorships, collaborations, and inquiries.",
  },
  hero: {
    imageLabel: "[Image: Contact photo]",
    headline: "[Contact Headline]",
    subline: "[Contact Subline]",
  },
  form: {
    lede: "[Form Lede]",
    nameLabel: "Full name",
    namePlaceholder: "Enter your name",
    emailLabel: "Email address",
    emailPlaceholder: "Enter your email",
    messageLabel: "Message",
    messagePlaceholder: "Your message",
    submitLabel: "Send message",
    sendingLabel: "Sending...",
    successMessage: "Message received. We will get back to you soon.",
    errorMessage: "Could not send your message. Please try again.",
    validation: {
      nameRequired: "Please enter your full name.",
      emailInvalid: "Please enter a valid email address.",
      messageRequired: "Please enter a message.",
    },
  },
  details: {
    phoneLabel: "Phone",
    phone: "+91 99450 27170",
    emailLabel: "Email",
    email: "agnipaksha.vitbhopal@gmail.com",
    locationLabel: "Location",
    location: "VIT Bhopal University",
    followLabel: "Follow",
    socials: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/agnipaksha?jplx=MXFmeHQ3MnAxejd3Nw==",
      },
      {
        label: "YouTube",
        href: "https://youtube.com/@agnipaksha?si=60Gl4ACD_kGjd3I4",
      },
    ] satisfies readonly ContactSocial[],
  },
} as const;
