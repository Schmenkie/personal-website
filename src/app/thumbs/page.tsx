import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/minimal/site-header";
import { gridItems } from "@/lib/work";

// SCRATCH PAGE — not linked from anywhere, delete once Spencer picks a thumbnail
// treatment. Shows the same four work tiles under each variant so they can be compared.
export const metadata: Metadata = {
  title: "Thumbnails · scratch",
  robots: { index: false, follow: false },
};

type Variant = {
  name: string;
  note: string;
  frame: string; // the box
  img: string; // the image inside it
};

const VARIANTS: Variant[] = [
  {
    name: "A. Framed, whole screen",
    note: "What's on the branch now. Soft card, 7% inset, nothing cropped.",
    frame: "aspect-[4/5] rounded-[3px] bg-[#EFEFEC] p-[7%]",
    img: "h-full w-full rounded-[3px] object-contain",
  },
  {
    name: "B. Framed, tighter",
    note: "Same card, 3% inset. Everything gets bigger, the row gets busier.",
    frame: "aspect-[4/5] rounded-[3px] bg-[#EFEFEC] p-[3%]",
    img: "h-full w-full rounded-[3px] object-contain",
  },
  {
    name: "C. No card, straight on the paper",
    note: "No box at all. Quietest option, and the row stops lining up.",
    frame: "aspect-[4/5] p-0",
    img: "h-full w-full rounded-[3px] object-contain",
  },
  {
    name: "D. Cropped to the tile",
    note: "What the site had before: filled 4:5, cropped from the top.",
    frame: "aspect-[4/5] rounded-[3px] bg-[#EDEDEA] p-0",
    img: "h-full w-full rounded-[3px] object-cover object-top",
  },
  {
    name: "E. Square frames",
    note: "1:1 instead of 4:5. More paper between rows, less of each image.",
    frame: "aspect-square rounded-[3px] bg-[#EFEFEC] p-[7%]",
    img: "h-full w-full rounded-[3px] object-contain",
  },
  {
    name: "F. Tall frames",
    note: "2:3. Phone screens get much bigger; covers get letterboxed.",
    frame: "aspect-[2/3] rounded-[3px] bg-[#EFEFEC] p-[7%]",
    img: "h-full w-full rounded-[3px] object-contain",
  },
  {
    name: "G. Framed, darker paper",
    note: "Variant A with a touch more contrast behind the screens.",
    frame: "aspect-[4/5] rounded-[3px] bg-[#E4E4DF] p-[7%]",
    img: "h-full w-full rounded-[3px] object-contain",
  },
];

export default function ThumbsScratch() {
  const items = gridItems();
  return (
    <div className="minimal flex min-h-dvh flex-col px-4 py-3.5">
      <SiteHeader />
      <main className="mt-10 flex flex-col gap-14">
        <p className="muted">
          Scratch page. The same four tiles, seven treatments. Not linked from the site.
        </p>
        {VARIANTS.map((v) => (
          <section key={v.name} className="flex flex-col gap-3">
            <div>
              <h2>{v.name}</h2>
              <p className="muted">{v.note}</p>
            </div>
            <ul className="grid max-w-[1200px] grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4">
              {items.map((it) => (
                <li key={it.key}>
                  <span className={`block w-full ${v.frame}`}>
                    <Image
                      src={it.shot.src}
                      alt={it.shot.alt}
                      width={it.shot.width}
                      height={it.shot.height}
                      sizes="(min-width: 1024px) 300px, 50vw"
                      loading="eager"
                      className={`block ${v.img}`}
                    />
                  </span>
                  <span className="mt-2 block">{it.project.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </div>
  );
}
