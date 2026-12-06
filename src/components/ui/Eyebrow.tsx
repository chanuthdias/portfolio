import type { ReactNode } from "react";

/** Small uppercase accent label above a heading, e.g. "SELECTED WORK". */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[13px] font-bold tracking-[0.16em] text-accent ${className}`}>{children}</p>
  );
}
