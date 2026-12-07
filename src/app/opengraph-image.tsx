import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ONE_LINE } from "@/components/minimal/links";

// The link preview: the same paper, ink and purple record as every page.
// Prerendered at build time, so the font read happens on the build machine.
export const alt = "Spencer Curnow — makes apps and magazines in Bellevue, WA.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#FBFBF9";
const INK = "#111111";
const MUTED = "#6B6B66";
const PURPLE = "#7A2FF2";

export default async function Image() {
  const mono = await readFile(join(process.cwd(), "assets/GeistMono-Regular.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: PAPER,
          color: INK,
          fontFamily: "Geist Mono",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
        }}
      >
        {/* The record, same as the favicon */}
        <svg width="72" height="72" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="15.5" fill={PURPLE} />
          <circle cx="16" cy="16" r="12" fill="none" stroke="#5B17CF" strokeWidth="1" />
          <circle cx="16" cy="16" r="9.2" fill="none" stroke="#5B17CF" strokeWidth="1" />
          <circle cx="16" cy="16" r="5.6" fill={INK} />
          <circle cx="16" cy="16" r="1.6" fill={PAPER} />
        </svg>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, lineHeight: 1.1 }}>Spencer Curnow</div>
          <div style={{ fontSize: 34, color: MUTED, marginTop: 18 }}>{ONE_LINE}</div>
        </div>

        <div style={{ display: "flex", fontSize: 28, color: MUTED }}>
          Sleeve · Yurr Magazine · Schmenk Golf · SoundSauce
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Geist Mono", data: mono, style: "normal", weight: 400 }] },
  );
}
