import type { ReactNode } from "react";

/** Centred page column (max 1240px) with responsive side padding. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-[clamp(18px,4vw,48px)] ${className}`}>
      {children}
    </div>
  );
}
