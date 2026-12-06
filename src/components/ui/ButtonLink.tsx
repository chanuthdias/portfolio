import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  /** Show a soft accent shadow under a primary button. */
  glow?: boolean;
  /** Smaller side padding and text on phones (for long labels like an email address). */
  compact?: boolean;
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-xl font-semibold transition duration-200 hover:-translate-y-0.5 hover:brightness-110";

const variants: Record<Variant, string> = {
  primary: "bg-accent py-4 text-on-accent",
  outline: "border border-outline py-[15px] text-ink hover:bg-white/[0.03]",
};

/** A link styled as a button (all buttons on this site navigate somewhere). */
export function ButtonLink({
  href,
  variant = "primary",
  glow = false,
  compact = false,
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  const size = compact ? "px-5 text-[15px] sm:px-[26px] sm:text-base" : "px-[26px] text-base";
  const shadow = glow ? "shadow-[0_16px_40px_-16px_var(--color-accent)]" : "";
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${size} ${shadow} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
