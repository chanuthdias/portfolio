import type { IconType } from "react-icons";
import type { LineIconName } from "@/components/ui/LineIcon";

export interface NavLink {
  label: string;
  /** In-page anchor, e.g. "#work". */
  href: `#${string}`;
}

export interface SiteConfig {
  name: string;
  initials: string;
  role: string;
  /** Browser tab / search result title. */
  title: string;
  /** Meta description for search engines and link previews. */
  description: string;
  availability: string;
  pitch: string;
  pitchHighlight: string;
  photo: { src: string; alt: string; width: number; height: number };
  email: string;
  phone: { display: string; href: `tel:${string}` };
  /** Path of the CV in public/, or null to hide the "Download CV" button. */
  cvPath: string | null;
  links: { github: string; linkedin: string };
  contact: { eyebrow: string; heading: string; text: string };
}

export interface Service {
  title: string;
  description: string;
  icon: LineIconName;
}

export interface Technology {
  name: string;
  /** Official logo component from react-icons. */
  icon: IconType;
  /** Brand colour shown on hover. */
  color: `#${string}`;
}

export interface Project {
  title: string;
  description: string;
  icon: LineIconName;
  tags: string[];
  /** GitHub repository as "owner/name". */
  repo: `${string}/${string}`;
}

export interface Experience {
  role: string;
  company: string;
  /** e.g. "2024 · 7 months · Sri Lanka" */
  meta: string;
  highlights: string[];
}

export interface TimelineEntry {
  year: string;
  title: string;
  subtitle: string;
}
