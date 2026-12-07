import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/minimal/site-header";
import { SiteFooter } from "@/components/minimal/site-footer";

export const revalidate = 600;
export const metadata: Metadata = {
  title: "Liner notes · Spencer Curnow",
  description: "Who Spencer Curnow is, how he got here, and what he's working on.",
};

// The one page about Spencer rather than the work. Keep it short and in his
// voice; the facts here should match /resume.
const NOTES = [
  "I'm Spencer. I make apps and magazines in Bellevue, Washington. Most of what I build starts with music, and the rest of it usually ends up there anyway.",
  "I have a psychology degree and no computer science one. Before this I ran the intramural sports program at Boise State — hired and trained a staff of 29, kept 1,900 students coming back season after season — and then spent two years in physical therapy clinics as the person everything routed through. Both taught me more about software than I expected: watch what people actually do, take out the step they keep tripping on, and make it work for the sixty-year-old as well as the twenty-year-old.",
  "I taught myself to build in 2025 and haven't stopped since. Two apps on the App Store, a magazine, a remix tool, and a handful of things that only I use. All of it designed and built alone, in short loops: sketch the screen, build it, live with it for a week, throw out whatever I don't open. The current version of Sleeve is mostly made of things I deleted.",
  "Away from the screen: records, Ableton, and a remix I keep not finishing. I cook most nights. I golf often enough that my dad's weekly group turned into an app. I'd rather be outside than anywhere else, which in Washington means being slightly damp most of the year.",
  "What I want next is product and design work where I own the whole thing — what it should be, how it looks, and whether it actually got built. On the side I build websites for creative spaces and local businesses.",
];

const NOW = [
  ["Sleeve", "A year-end recap for everyone who kept a diary in 2026."],
  ["Yurr Magazine", "The next issue, and the archive of the first twenty."],
  ["Web", "Sites for recording studios, photographers and shops near me."],
];

export default function AboutPage() {
  return (
    <div className="minimal flex min-h-dvh flex-col px-4 py-3.5">
      <SiteHeader />

      <main className="mt-10 flex max-w-[560px] flex-col gap-10">
        <section className="flex max-w-[460px] flex-col gap-2.5">
          <h1>Liner notes</h1>
          {NOTES.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </section>

        <section className="flex flex-col gap-2.5">
          <h2 className="muted">Now</h2>
          <dl className="flex flex-col gap-1.5">
            {NOW.map(([what, line]) => (
              <div key={what} className="grid grid-cols-1 gap-x-4 sm:grid-cols-[140px_minmax(0,1fr)]">
                <dt>{what}</dt>
                <dd className="muted m-0">{line}</dd>
              </div>
            ))}
          </dl>
        </section>

        <nav aria-label="More" className="flex flex-col items-start">
          <Link href="/work">the work →</Link>
          <Link href="/resume">resume →</Link>
          <a href="mailto:scurnow24@gmail.com">say hi →</a>
        </nav>
      </main>

      <div className="flex-1" />
      <SiteFooter />
    </div>
  );
}
