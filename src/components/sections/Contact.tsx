import type { ReactNode } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { site } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineIcon } from "@/components/ui/LineIcon";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mt-[clamp(88px,10vw,140px)] overflow-hidden rounded-[28px] border border-line-strong bg-card px-[clamp(22px,4vw,48px)] py-[clamp(44px,7vw,88px)] text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-full left-1/2 aspect-square w-[80%] animate-glow rounded-full bg-[radial-gradient(circle,var(--color-accent)_0%,rgb(18_19_22/0)_60%)]"
      />
      <Reveal className="relative flex flex-col items-center gap-[22px]">
        <Eyebrow>{site.contact.eyebrow}</Eyebrow>
        <h2
          id="contact-heading"
          className="max-w-[760px] text-[clamp(34px,5.6vw,68px)] leading-[1.05] font-bold tracking-[-0.04em]"
        >
          {site.contact.heading}
        </h2>
        <p className="max-w-[520px] text-body">{site.contact.text}</p>

        <div className="flex w-full flex-wrap justify-center gap-3.5">
          <ButtonLink href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} compact>
            <LineIcon name="mail" size={17} className="flex-none" />
            {site.email}
          </ButtonLink>
          {site.cvPath && (
            <ButtonLink href={site.cvPath} variant="outline" download="Chanuth_Dias_CV.pdf">
              <LineIcon name="download" size={17} />
              Download CV
            </ButtonLink>
          )}
        </div>

        <ul className="mt-1.5 flex gap-3" aria-label="Other ways to reach me">
          <li>
            <IconButton href={site.links.linkedin} label="LinkedIn profile" external>
              <FaLinkedinIn aria-hidden="true" className="size-[19px]" />
            </IconButton>
          </li>
          <li>
            <IconButton href={site.links.github} label="GitHub profile" external>
              <SiGithub aria-hidden="true" className="size-[19px]" />
            </IconButton>
          </li>
          <li>
            <IconButton href={site.phone.href} label={`Call ${site.phone.display}`}>
              <LineIcon name="telephone" size={19} strokeWidth={1.8} />
            </IconButton>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}

function IconButton({
  href,
  label,
  external = false,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={external ? `${label} (opens in a new tab)` : label}
      title={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex size-12 items-center justify-center rounded-xl border border-outline text-soft transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-ink"
    >
      {children}
    </a>
  );
}
