"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LineIcon } from "@/components/ui/LineIcon";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
  };
  const item: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.8, ease } },
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="grid grid-cols-1 items-center gap-10 pt-[clamp(8px,3vw,40px)] min-[880px]:grid-cols-[1.1fr_1fr]"
    >
      <motion.div
        className="flex flex-col gap-[26px]"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="inline-flex items-center gap-2.5 self-start rounded-full border border-[#2E2F35] bg-[#18191D] px-3.5 py-[7px] text-[13px] text-soft"
        >
          <span aria-hidden="true" className="size-2 animate-ping-dot rounded-full bg-online" />
          {site.availability}
        </motion.p>

        <motion.div variants={item} className="flex flex-col gap-3.5">
          <h1
            id="hero-heading"
            className="text-[clamp(48px,7.6vw,96px)] leading-none font-bold tracking-[-0.045em]"
          >
            {site.name}
          </h1>
          <p className="text-[clamp(14px,1.6vw,19px)] font-semibold tracking-[0.18em] text-accent uppercase">
            {site.role}
          </p>
        </motion.div>

        <motion.p
          variants={item}
          className="max-w-[520px] text-[clamp(16px,1.6vw,19px)] leading-[1.65] text-body"
        >
          {site.pitch}
          <br />
          <span className="text-ink">{site.pitchHighlight}</span>
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap gap-3.5">
          <ButtonLink href="#contact" glow>
            Hire me
            <LineIcon name="arrowRight" size={17} strokeWidth={2.2} />
          </ButtonLink>
          <ButtonLink href="#work" variant="outline">
            View my work
          </ButtonLink>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative mx-auto w-full max-w-[340px] min-[880px]:mt-9 sm:max-w-[430px]"
        initial={reduce ? false : { opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduce ? { duration: 0 } : { duration: 1, delay: 0.2, ease }}
      >
        {/* Soft blue glow behind the photo, slowly pulsing */}
        <div
          aria-hidden="true"
          className="absolute top-[45%] left-1/2 aspect-square w-full animate-glow rounded-full bg-[radial-gradient(circle,rgb(91_141_239/0.45)_0%,rgb(18_19_22/0)_62%)] sm:w-[115%]"
        />
        <Image
          src={site.photo.src}
          alt={site.photo.alt}
          width={site.photo.width}
          height={site.photo.height}
          preload
          sizes="(min-width: 640px) 430px, 340px"
          className="relative block h-auto w-full [mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)]"
        />
      </motion.div>
    </section>
  );
}
