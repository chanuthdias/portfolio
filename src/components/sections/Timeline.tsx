"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { TimelineEntry } from "@/data/types";

/** Time between one dot and the next while the line draws downward. */
const STEP = 0.32;

/**
 * Vertical timeline.
 *
 * Geometry (all relative to each entry, which has 28px of left padding):
 * - the year line is exactly 20px tall (leading-5), so its vertical centre is 10px;
 * - the 14px dot sits at top: 3px, so its centre is also 10px, centred on the year;
 * - the dot spans x = -28px … -14px (centre -21px) and the 2px line spans -22px … -20px
 *   (centre -21px), so the line runs through the dot centres;
 * - each segment starts at its own dot centre (top: 10px) and ends at the next dot's
 *   centre (bottom: -10px). The last entry has no segment, so the line stops at the last dot.
 */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const reduce = useReducedMotion();

  const dot: Variants = {
    hidden: reduce ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 },
    show: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: reduce
        ? { duration: 0 }
        : { delay: i * STEP, type: "spring", stiffness: 420, damping: 18 },
    }),
  };
  const line: Variants = {
    hidden: { scaleY: reduce ? 1 : 0 },
    show: (i: number) => ({
      scaleY: 1,
      transition: reduce
        ? { duration: 0 }
        : { delay: i * STEP + 0.12, duration: STEP, ease: "linear" },
    }),
  };
  const text: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, x: -8 },
    show: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: reduce ? { duration: 0 } : { delay: i * STEP + 0.05, duration: 0.45 },
    }),
  };

  return (
    <motion.ol
      className="relative pl-7"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {entries.map((entry, i) => {
        const isLast = i === entries.length - 1;
        return (
          <li key={`${entry.year}-${entry.title}`} className={`relative ${isLast ? "" : "pb-6"}`}>
            {!isLast && (
              <motion.span
                aria-hidden="true"
                custom={i}
                variants={line}
                className="absolute top-[10px] -bottom-[10px] left-[-22px] w-0.5 origin-top bg-[linear-gradient(var(--color-accent),#33343A)]"
              />
            )}
            <motion.span
              aria-hidden="true"
              custom={i}
              variants={dot}
              className="absolute top-[3px] left-[-28px] size-3.5 rounded-full border-2 border-accent bg-card shadow-[0_0_0_4px_rgb(18_19_22/0.9)]"
            />
            <motion.div custom={i} variants={text}>
              <p className="text-xs leading-5 font-semibold tracking-[0.06em] text-faint">
                {entry.year}
              </p>
              <h3 className="mt-0.5 text-base font-semibold">{entry.title}</h3>
              <p className="mt-0.5 text-sm text-muted">{entry.subtitle}</p>
            </motion.div>
          </li>
        );
      })}
    </motion.ol>
  );
}
