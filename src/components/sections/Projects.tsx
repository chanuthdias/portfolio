import { SiGithub } from "react-icons/si";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import type { Project } from "@/data/types";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineIcon } from "@/components/ui/LineIcon";

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-heading" className="mt-[clamp(88px,10vw,140px)]">
      <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow className="mb-2">SELECTED WORK</Eyebrow>
          <h2
            id="work-heading"
            className="text-[clamp(32px,4.4vw,52px)] leading-[1.05] font-bold tracking-[-0.035em]"
          >
            Projects I&apos;m proud of
          </h2>
        </div>
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-outline px-[18px] py-3 text-[15px] font-medium text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.03]"
        >
          GitHub
          <LineIcon name="arrowUpRight" size={15} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Reveal>

      <ol className="border-t border-line-strong">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.repo} delay={Math.min(i, 3) * 0.05}>
            <ProjectRow project={project} number={String(i + 1).padStart(2, "0")} />
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function ProjectRow({ project, number }: { project: Project; number: string }) {
  return (
    <a
      href={`https://github.com/${project.repo}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line-strong px-2 py-[26px] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-hover sm:hover:pl-5"
    >
      <span className="flex-none text-sm font-semibold text-faint tabular-nums" aria-hidden="true">
        {number}
      </span>
      <span className="flex size-[52px] flex-none items-center justify-center rounded-[14px] border border-line-strong bg-raised text-accent">
        <LineIcon name={project.icon} strokeWidth={1.8} />
      </span>

      <div className="min-w-0 flex-[1_1_300px]">
        <h3 className="text-[clamp(19px,2vw,24px)] font-semibold tracking-[-0.02em]">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted">{project.description}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] [overflow-wrap:anywhere] text-faint">
          <SiGithub aria-hidden="true" className="size-3.5 flex-none" />
          {project.repo}
        </span>
      </div>

      {/* Tags + arrow stay together: their own line on phones/tablets, inline on desktop. */}
      <div className="flex basis-full items-center gap-6 lg:basis-auto">
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-lg border border-line-strong bg-raised px-2.5 py-[5px] text-xs text-soft"
            >
              {tag}
            </li>
          ))}
        </ul>

        <span
          aria-hidden="true"
          className="ml-auto flex size-[42px] flex-none items-center justify-center rounded-full border border-outline text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
        >
          <LineIcon name="arrowUpRight" size={16} />
        </span>
      </div>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
