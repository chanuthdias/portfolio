import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/sections/Hero";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { TechStrip } from "@/components/sections/TechStrip";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-accent px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Container>
          <Hero />
          <WhatIDo />
        </Container>
        <TechStrip />
      </main>
    </>
  );
}
