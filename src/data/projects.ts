import type { Project } from "./types";

/**
 * Projects list. Each row links to https://github.com/<repo> in a new tab.
 * Row numbers (01, 02, …) are generated from the order of this array.
 *
 * TODO(chanuth): these repo names are PLACEHOLDERS. Replace each `repo` value with the
 * real "owner/repository" once the repositories are public on GitHub.
 */
export const projects: Project[] = [
  {
    title: "Custom LLM for neurodiverse students",
    description:
      "Honours project — a fine-tuned Gemini learning assistant for students with ADHD, ASD, dyslexia and more.",
    icon: "spark",
    tags: ["React", "Python", "Gemini"],
    repo: "chanuthdias/neurodiverse-llm", // TODO: placeholder repo
  },
  {
    title: "Distributed jokes platform on Azure",
    description:
      "Microservices behind a Kong gateway on multiple Azure VMs, shipped with Terraform and GitHub Actions.",
    icon: "cloud",
    tags: ["Node.js", "Docker", "Terraform"],
    repo: "chanuthdias/distributed-jokes-app", // TODO: placeholder repo
  },
  {
    title: "AR app for the deaf community",
    description: "Augmented reality with live speech-to-text and text-to-speech conversion.",
    icon: "ear",
    tags: ["C#", "Unity AR"],
    repo: "chanuthdias/ar-accessibility-app", // TODO: placeholder repo
  },
  {
    title: "Interactive movie rating app",
    description: "Cross-platform app for browsing and rating films with a Firebase backend.",
    icon: "film",
    tags: ["Flutter", "Firebase"],
    repo: "chanuthdias/movie-rating-app", // TODO: placeholder repo
  },
  {
    title: "Real-time embedded control system",
    description: "Formal specification with UML, OCL and JML, plus deadlock-free Java concurrency.",
    icon: "shield",
    tags: ["Java", "UML", "OCL"],
    repo: "chanuthdias/embedded-control-system", // TODO: placeholder repo
  },
  {
    title: "UX research & predictive models",
    description:
      "Figma prototype evaluated with SUS scoring, and supervised learning on Kaggle datasets.",
    icon: "chart",
    tags: ["Figma", "scikit-learn"],
    repo: "chanuthdias/ux-data-science", // TODO: placeholder repo
  },
];
