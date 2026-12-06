import { site } from "@/data/site";
import { LineIcon } from "@/components/ui/LineIcon";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line-strong pt-7 pb-9 text-sm text-faint">
      <p>
        © <CurrentYear /> {site.name}. All rights reserved.
      </p>
      <p className="inline-flex items-center gap-2">
        <LineIcon name="code" size={15} strokeWidth={1.8} />
        Built with Next.js &amp; TypeScript
      </p>
    </footer>
  );
}
