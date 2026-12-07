import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/minimal/site-header";
import { SiteFooter } from "@/components/minimal/site-footer";

export const revalidate = 600;
export const metadata: Metadata = {
  title: "About · Spencer Curnow",
  description: "Spencer Curnow: a PT clinic by day, apps and magazines in the free hours, and a teaching degree next.",
};

// The one page about Spencer rather than the work, written from his own
// answers (2026-12-07). Keep its facts in step with /resume.
const NOTES: [string, string][] = [
  ["The short version", "I'm Spencer. I work at a physical therapy clinic, I make apps and magazines in whatever free time is left, and I'm going to be a teacher."],
  ["Where I'm from", "I was born in Edmonds and raised in Spokane. I did my freshman year at Spokane Falls, the COVID one, then finished at Boise State, and moved back to Seattle after I graduated."],
  ["School", "I'm applying to MAT programs now to teach social studies, and I should be done in fall 2028. Almost everyone in my family teaches: my dad, his parents, my aunts and uncles. My degree is in psychology, so social studies is the honest route in; PE needs classes I can take for free once I'm actually teaching, so I'll add that endorsement after I start. What I want out of it is to be around kids, to coach football, basketball or baseball, and to make a decent living doing it. I suspect being able to build things will help there too, whether that's something for a classroom or just cutting the busywork out of my own week once I know what teaching actually asks of me."],
  ["The clinic", "The clinic is my only income right now, and it's a good day's work. I open the place, roll people out and stretch them, then spend the day making sure the clinicians have what they need and clearing up behind them."],
  ["The apps", "I don't write code. I had no development experience when I started and I still couldn't build any of this by hand. Claude Code writes it, and I bring the idea, the design, and the stubbornness to keep going until it works the way I pictured it. Learning a language first would have cost me years before I made the first thing I wanted. This way I get to go straight at the idea, in whatever hours I have."],
  ["The first ones", "The first thing I tried to build was a tool for remixing. Reverse-engineering sound turned out to be harder than I knew, so it took a few years and a lot of cutting before it became something I actually use. The first thing that really worked was the golf app I made for my dad's weekly group."],
  ["Music", "Music came first and it keeps coming back. I got a music production certificate at Boise State and it opened my eyes to making things instead of only listening to them. I took some time off from it; this past year DJing pulled me back in, at home for now. I make remixes and my own productions, and most of it stays with me. Music lets me create what I want to hear, the same way the apps are things I wanted to use. That's the whole pattern, really. I make the thing I wish already existed."],
  ["The magazine", "The magazine started with an Instagram DM to Clint. We chopped it up and that was that. There are about seven of us in a Discord now, most of them finding people worth interviewing and writing the questions for them. Clint and I make the issues that go out: he interviews and posts, I build. Volume 3 is next, along with a printed edition and a site of its own."],
  ["The point", "If you take one thing from this: you can make whatever you want. We have the tools and the ability to build things, for ourselves and for other people. Take advantage of everything around you."],
];

const NOW = [
  ["School", "Applying to MAT programs. Social studies, finished in fall 2028."],
  ["Sleeve", "A year-end recap for everyone who kept a diary in 2026."],
  ["Yurr Magazine", "Volume 3, a printed edition, and a site of its own."],
  ["Music", "Remixes, my own productions, and learning to DJ properly."],
];

export default function AboutPage() {
  return (
    <div className="minimal flex min-h-dvh flex-col px-4 py-3.5">
      <SiteHeader />

      <main className="mt-10 flex max-w-[620px] flex-col gap-10">
        <section className="flex flex-col gap-2.5">
          <h1>About</h1>
          {NOTES.map(([label, para]) => (
            <div key={label} className="grid grid-cols-1 gap-x-6 sm:grid-cols-[130px_minmax(0,1fr)]">
              <p className="muted">{label}</p>
              <p className="max-w-[460px]">{para}</p>
            </div>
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
