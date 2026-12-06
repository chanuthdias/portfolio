import type { NavLink, SiteConfig } from "./types";

/** Personal details, links and page copy shown in the hero and contact sections. */
export const site: SiteConfig = {
  name: "Chanuth Dias",
  initials: "CD",
  role: "Software Engineer",
  title: "Chanuth Dias — Software Engineer",
  description:
    "Chanuth Dias is a software engineer who builds mobile apps, cloud systems and AI tools that are fast, reliable and accessible to everyone.",
  availability: "Available for full-time roles",
  pitch:
    "I build mobile apps, cloud systems and AI tools that are fast, reliable and accessible to everyone.",
  pitchHighlight: "Clean code. Thoughtful design. Real results.",
  photo: {
    src: "/profile.webp",
    alt: "Portrait of Chanuth Dias in a navy suit",
    width: 800,
    height: 1200,
  },
  email: "s.chanuthddias@gmail.com",
  phone: { display: "+94 76 636 6404", href: "tel:+94766366404" },
  // TODO(chanuth): the "Download CV" button is hidden while this is null. To show it, put a
  // CV WITHOUT your home address or date of birth at public/Chanuth_Dias_CV.pdf and set
  // this to "/Chanuth_Dias_CV.pdf".
  cvPath: null,
  links: {
    github: "https://github.com/chanuthdias",
    linkedin: "https://www.linkedin.com/in/chanuth-dias",
  },
  contact: {
    eyebrow: "LET'S TALK",
    heading: "Have a role or project in mind?",
    text: "I'm ready to join a team full-time and contribute from day one. Drop me a message. I usually reply within a day.",
  },
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];
