"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type RevealTag = "div" | "section" | "li" | "article";

type RevealProps = Omit<HTMLMotionProps<"div">, "initial" | "whileInView" | "viewport"> & {
  as?: RevealTag;
  /** Seconds to wait before animating. */
  delay?: number;
  /** Distance in px the element slides up from. */
  y?: number;
};

/**
 * Fades and slides its children up the first time they scroll into view.
 * With "reduce motion" switched on in the OS, content simply appears.
 */
export function Reveal({ as = "div", delay = 0, y = 24, children, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const Component = motion[as] as typeof motion.div;

  return (
    <Component
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduce ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}
