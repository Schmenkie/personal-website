import Link from "next/link";
import { LINKS } from "./links";

export function SiteFooter() {
  return (
    <footer className="muted mt-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
      <p className="flex min-h-11 items-center">
        {/* one inline run, so the sentence wraps like prose instead of the
            flex item "Liner notes" breaking across two lines on a phone */}
        <span>
          <Link href="/about" className="muted whitespace-nowrap hover:!text-[#7A2FF2]">Liner notes</Link>
          : produced, designed and built by Spencer Curnow.
        </span>
      </p>
      <div className="flex flex-wrap items-center gap-x-5">
        {LINKS.filter((l) => !l.nav).map((l) => (
          <a key={l.label} href={l.href} className="muted flex min-h-11 items-center hover:!text-[#7A2FF2]">
            {l.label}
          </a>
        ))}
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
