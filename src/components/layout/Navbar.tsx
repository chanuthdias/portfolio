"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navLinks, site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { LineIcon } from "@/components/ui/LineIcon";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-background/80 backdrop-blur-md">
      <Container>
        <nav aria-label="Main" className="flex items-center justify-between gap-6 py-5">
          <a
            href="#top"
            aria-label={`${site.name}, back to top`}
            className="text-[26px] font-extrabold tracking-[-0.06em] text-accent italic"
          >
            {site.initials}
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 text-[15px] md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="py-2.5 text-muted transition-colors duration-200 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            className="-mr-2 flex size-11 items-center justify-center rounded-xl text-soft transition-colors hover:bg-white/5 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <LineIcon name={open ? "close" : "menu"} size={22} />
          </button>
        </nav>
      </Container>

      {/* Mobile menu panel. It overlays the page so opening/closing never shifts the layout.
          Only opacity/transform are animated: animating height:"auto" makes Framer Motion
          restore the old scroll position, which cancels the jump to the chosen section. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full border-y border-line bg-background shadow-2xl md:hidden"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={reduce ? { duration: 0 } : { duration: 0.2, ease: "easeOut" }}
          >
            <Container>
              <ul className="flex flex-col py-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-2 py-3 text-lg text-soft transition-colors hover:bg-white/5 hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
