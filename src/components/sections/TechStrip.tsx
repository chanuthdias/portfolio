import type { CSSProperties } from "react";
import { technologies } from "@/data/tech";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Infinitely scrolling row of official technology logos.
 * The list is rendered twice and the track moves left by exactly 50%,
 * so the loop is seamless. Hovering anywhere on the strip pauses it.
 */
export function TechStrip() {
  return (
    <Reveal
      as="section"
      aria-label="Technologies I work with"
      className="group mx-auto mt-[clamp(40px,5vw,64px)] max-w-[1240px] overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_14%,#000_86%,transparent_100%)] py-3.5"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <LogoList />
        <LogoList hidden />
      </div>
    </Reveal>
  );
}

function LogoList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex flex-none items-center" aria-hidden={hidden || undefined}>
      {technologies.map(({ name, icon: Icon, color }) => (
        <li
          key={name}
          style={{ "--brand": color } as CSSProperties}
          className="mr-[clamp(40px,5vw,64px)] inline-flex items-center gap-2.5 py-1 text-xl font-bold tracking-[-0.02em] whitespace-nowrap text-muted/60 transition duration-300 hover:-translate-y-0.5 hover:text-(--brand)"
        >
          <Icon aria-hidden="true" focusable="false" className="size-[26px] flex-none" />
          {name}
        </li>
      ))}
    </ul>
  );
}
