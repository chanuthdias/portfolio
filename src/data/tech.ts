import {
  SiDocker,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGithubactions,
  SiGooglegemini,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPython,
  SiReact,
  SiTerraform,
} from "react-icons/si";
// Simple Icons no longer ships a Microsoft Azure logo (removed at Microsoft's request),
// so we use the Azure glyph from Microsoft's own VS Code Codicons set.
import { VscAzure } from "react-icons/vsc";
import type { Technology } from "./types";

/** Logos in the scrolling tech strip. `color` is the brand colour shown on hover. */
export const technologies: Technology[] = [
  { name: "Flutter", icon: SiFlutter, color: "#54C5F8" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Python", icon: SiPython, color: "#FFD43B" },
  { name: "Java", icon: SiOpenjdk, color: "#F89820" },
  { name: "Azure", icon: VscAzure, color: "#0089D6" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Terraform", icon: SiTerraform, color: "#8F5CD6" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", icon: SiMysql, color: "#F29111" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "Gemini AI", icon: SiGooglegemini, color: "#8AB4F8" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
];
