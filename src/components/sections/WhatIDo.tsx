import { services } from "@/data/services";
import { Reveal } from "@/components/motion/Reveal";
import { LineIcon } from "@/components/ui/LineIcon";

/** Three service highlights under the hero, blended into the background. */
export function WhatIDo() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mt-[clamp(48px,6vw,80px)]">
      <h2 id="about-heading" className="sr-only">
        What I do
      </h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-8 gap-y-2">
        {services.map((service, i) => (
          <Reveal
            as="li"
            key={service.title}
            delay={i * 0.1}
            className="flex items-start gap-[18px] py-3"
          >
            <span className="flex size-[54px] flex-none items-center justify-center rounded-[14px] border border-[#2A2B31] bg-[#1F2025] text-accent">
              <LineIcon name={service.icon} />
            </span>
            <div>
              <h3 className="mb-1.5 text-lg font-semibold tracking-[-0.01em]">{service.title}</h3>
              <p className="text-sm leading-[1.6] text-muted">{service.description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
