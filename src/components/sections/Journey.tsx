import { education, experience } from "@/data/journey";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineIcon } from "@/components/ui/LineIcon";
import { Timeline } from "./Timeline";

const card =
  "relative min-w-0 overflow-hidden rounded-3xl border border-line-strong p-[clamp(26px,3.4vw,40px)]";

/** Accent glow that sits half outside a card corner. */
function CornerGlow({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute size-[260px] rounded-full bg-[radial-gradient(circle,var(--color-accent)_0%,rgb(18_19_22/0)_65%)] opacity-35 ${className}`}
    />
  );
}

export function Journey() {
  return (
    <section
      id="journey"
      aria-label="Journey"
      className="mt-[clamp(88px,10vw,140px)] grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      {/* Experience */}
      <Reveal
        as="article"
        aria-labelledby="experience-heading"
        className={`${card} flex flex-col gap-[22px] bg-[linear-gradient(160deg,#1D1E23_0%,var(--color-card)_100%)]`}
      >
        <CornerGlow className="-top-20 -right-20" />
        <Eyebrow className="relative">
          <span id="experience-heading">EXPERIENCE</span>
        </Eyebrow>
        <div className="relative">
          <p className="text-[13px] text-muted">{experience.meta}</p>
          <h3 className="mt-1.5 mb-0.5 text-[clamp(22px,2.4vw,28px)] leading-[1.2] font-bold tracking-[-0.02em]">
            {experience.role}
          </h3>
          <p className="text-base text-soft">{experience.company}</p>
        </div>
        <ul className="relative flex flex-col gap-3 text-[15px] text-body">
          {experience.highlights.map((point) => (
            <li key={point} className="flex gap-3">
              <LineIcon
                name="check"
                size={18}
                strokeWidth={2.2}
                className="mt-[3px] flex-none text-accent"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Education & awards */}
      <Reveal
        as="article"
        delay={0.1}
        aria-labelledby="education-heading"
        className={`${card} bg-[linear-gradient(200deg,#1D1E23_0%,var(--color-card)_100%)]`}
      >
        <CornerGlow className="-bottom-20 -left-20" />
        <Eyebrow className="relative mb-[22px]">
          <span id="education-heading">EDUCATION &amp; AWARDS</span>
        </Eyebrow>
        <Timeline entries={education} />
      </Reveal>
    </section>
  );
}
