@AGENTS.md

# Spencer Curnow · personal website

A **personal portfolio** (Spencer's call, 2026-10-04): who he is, what he's made, how to reach him. Readers are employers (product/design roles), clients and people he meets. The studio pitch lives on its own page at `/web`, reached only from the footer's "Hire me" link and from outreach messages.

Since 2026-10-06 the whole site is a **minimal, plain design** (see Design system). It replaced a dark, animated template that Spencer felt "looks like it was put together with AI". Keep it simple: when in doubt, remove.

## Start here (new session)

- **Folders to connect:** `~/personal-website` (this repo) and `~/Archive/Web Studio` (the studio business: leads, outreach agent, site template). Connect `~/sleeve`, `~/golf-app`, `~/audio-analyzer-pro` or `~/Downloads/Yurr Magazine` only when a task needs their screenshots or facts.
- **How changes ship:** edit, lint (`npx eslint src`), commit on `main` with author `Spencer Curnow <scurnow24@gmail.com>`, then **Spencer runs `git push origin main` himself** (sessions have no GitHub credentials). Vercel deploys in ~1–2 min; check https://spencercurnow.com after. For bigger changes, commit on a branch and have him push the branch: Vercel builds a private preview (he must be signed in to Vercel to open it), then merge.
- **Testing without his Mac's network:** Google Fonts don't load in the cloud container, so test builds there swap `next/font/google` for the `geist` package. Never commit that swap.
- Read "Outstanding asks" at the bottom before starting: most open work is waiting on material from Spencer.

## Stack and deploy

- Next.js 16 (app router), React 19, Tailwind v4. (`framer-motion` and `lucide-react` are still in package.json but no page uses them since the 2026-10 redo; safe to uninstall.)
- Fonts via `next/font/google`: **Geist Mono** (`--font-geist-mono`) for every public page. DM Serif Display + Plus Jakarta Sans are still loaded only for `/admin/hub`.
- **Live at https://spencercurnow.com** (as of 2026-05-28).
  - GitHub: `Schmenkie/personal-website` (public).
  - Hosting: Vercel project `personal-website` under `Schmenks's projects` (Hobby tier). Auto-deploys on push to `main`; other branches get private preview deploys.
  - Domain: `spencercurnow.com` registered at Cloudflare. DNS managed by Cloudflare with Vercel-recommended CNAME flattening (via one-time domain-connect authorization, not ongoing API access). Apex is canonical, `www` redirects to apex.
- Analytics: PostHog client-side via [src/components/PostHogProvider.tsx](src/components/PostHogProvider.tsx). Reuses the LinkUp Golf project key (`NEXT_PUBLIC_POSTHOG_KEY` in Vercel env + `.env.local`). Every event tagged `app: 'personal_website'` so dashboards filter per app inside the shared project. SPA pageviews tracked via `usePathname`; DNT respected.
- Dev: `npm run dev` (port 3000). Project has `.claude/launch.json` wired for the preview MCP, so `mcp__Claude_Preview__preview_start { name: "dev" }` Just Works.

## Design system (2026-10 redo)

Inspired by linusrogge.com (Spencer's reference): one small monospace face, paper background, almost nothing else. Borrow the principles, never copy that site's look (Spencer explicitly doesn't want a copy).

- **Scope:** every public page wraps its content in `<div className="minimal ...">`. All styling for it is the `.minimal` block at the bottom of [globals.css](src/app/globals.css) (`body:has(.minimal)` switches the page background). The older dark tokens above it exist only for `/admin/hub`. The minimal resets live in `@layer base` with `:where()` so Tailwind utilities always win.
- **Type:** Geist Mono, 13px / 18px, weight 400 everywhere. Headings are the same size as body text; hierarchy comes from order, spacing and the muted color, never from size or bold.
- **Color:** paper `#FBFBF9`, ink `#111111`, muted `#6B6B66` (5.3:1, use the `.muted` class). The purple record (`#7A2FF2`, Spencer's favorite color) is the only accent: the favicon `src/app/icon.svg`, `apple-icon.png`, the header mark and the home turntable's Play button share it. No gradients, shadows, cards, badges or pill buttons.
- **Links:** plain ink text, hover goes muted (footer links hover purple). The one filled button is the black "Get a free mockup" on `/web` (`a.cta`).
- **Motion:** only the records (spin while playing, tonearm swing) and a 150ms opacity hover on thumbnails. All of it is off under `prefers-reduced-motion`.
- **Shared pieces** in [src/components/minimal/](src/components/minimal/): `site-header.tsx`, `spin-header.tsx`, `site-footer.tsx`, `links.tsx` (all links + the one-line bio `ONE_LINE`), `record-player.tsx`, `use-spin.ts`, `vinyl-mark.tsx`, `work-grid.tsx`, `print-button.tsx`.
- **Accessibility floor:** text 4.5:1+, touch targets `min-h-11` on standalone controls, real `<a>`/`<button>`, alt text on every image.

### Spinning today

Spencer's latest **Sleeve daily spin** ([src/lib/spin.ts](src/lib/spin.ts)): a REST read of Sleeve's `daily_spins` (world-readable via RLS) with Sleeve's *publishable* key, filtered to Spencer's user id `029305af-40b4-49ee-b2f0-a3b401d32b33`, linking to `getsleeve.app/user/<username>`. The URL is built with `URLSearchParams` on purpose (the production compiler mangled string concatenation once).

- The server render is cached 10 min (`revalidate = 600`). **The browser always re-asks Sleeve on load** ([use-spin.ts](src/components/minimal/use-spin.ts) `useSpin`) and swaps in a newer spin, so a spin posted a minute ago shows right away (added 2026-10-07 after Spencer posted one and the site lagged).
- Playing uses the 30s Apple preview (`preview_url`); the label shows the album cover (`cover_url`, resized via the `/NNNxNNNbb.jpg` suffix).
- Label reads "today's spin" if posted in the last 24h, else "last spin". **On any failure it renders nothing**; the page must never break over it.

## Page architecture

All work content lives in **[src/lib/work.ts](src/lib/work.ts)**. Every page reads from it; add or edit work there only.

- `PROJECTS`: name, one-line, `where`, body, optional `story` (the lightbox text; falls back to body), links, `shots`. Yurr also has `issues` (its archive).
- A `Shot` can carry `slides` (a set the lightbox plays in order: a Yurr issue or an app walkthrough), `href` (tile links somewhere instead of opening), `line` (text under a tile), `tagline` + `post` (Yurr issues).
- Helpers: `walkthrough(dir, name, line, screens, tile?)` builds an app tile (`tile` picks which screen faces out on /work without changing the order the walkthrough plays in) from `public/projects/<dir>/screens/*.jpg` (720×1558); `issue(slug, no, who, vol, count, tagline, post?)` builds a Yurr issue from `public/projects/yurr/<slug>/NN.jpg` (1080×1350).
- Every project also carries `short`: the two or three words the home tracklist shows. Keep it shorter than `oneLine`, which is the /work index row.
- `GRID_ORDER` sets the /work tile order; `TOOLS` is the private-tools list.

Pages:

- **`/`** ([page.tsx](src/app/page.tsx)): left = **the intro** (`INTRO` in [links.tsx](src/components/minimal/links.tsx)), then the work as a two-sided **tracklist** (Side A = `PROJECTS` A1..A4 → `/work/<slug>`, Side B = `TOOLS` B1..B3 "Private"). Right = **the turntable** ([record-player.tsx](src/components/minimal/record-player.tsx)): today's spin on a big record. Click the record or "Play 30s" to play/pause.
  - **The intro (added 2026-12-07)**: two paragraphs lifted verbatim from `/about` ("The short version" and the first two sentences of "The apps"), then a muted "If something here is interesting, say hi." Before it the whole page said only "Makes apps and magazines in Bellevue, WA.", so a stranger who never clicked About left with nothing. **The words are his** — they came from his own interview answers, so edit them on `/about` first and carry them over, never the other way round. The ask stays soft on purpose: he is not job-hunting (MAT programs start fall 2028), he just wants a door open. `ONE_LINE` still exists and still feeds [opengraph-image.tsx](src/app/opengraph-image.tsx).
  - **Each Side A track carries a two or three word `short`** (`Music diary`, `Interview magazine`, `Golf GPS`, `Remix tool`) between the name and the leader, because "A1 Sleeve ... App Store" told a stranger nothing about what Sleeve is. **Below `sm` the `where` column is hidden**, not the `short`: three columns collided at 375px and what a thing *is* beats where it lives.
  - The album cover is a **round label at r=200 of a 250 record** (as big as it goes while leaving a groove ring for the needle; Spencer tried square and preferred round). Cover loads at 800px.
  - Playing: record spins (3.7s per turn, Spencer slowed it 30%) and the tonearm swings 12° around its pivot (510,36 in the 540×520 viewBox) so the needle lands on the groove ring. Paused: arm lifts off, record stops where it is.
  - Desktop: the home page fits one screen (record sized from the viewport height). Below 1024px the record is small and centered (360px tablet, 210px phone) with the song line full width under it.
  - Spencer will add 2–3 photos of himself to the home page later. Don't ship placeholders.
- **Header** (all pages): name (home) + Work, Resume, Email (`LINKS` with `nav: true`). Inner pages also show the small purple record + "spinning today" (click to play).
- **Footer** (all pages): "Liner notes: produced, designed and built by Spencer Curnow." + **Hire me (→ /web) · Sleeve · Instagram (@spencer.curnow) · GitHub · LinkedIn** + year. Links wrap on phones. The credit line is **one inline `<span>` inside the flex `<p>`** so it wraps like prose; as two flex items the link itself broke into "Liner / notes" on a phone (fixed 2026-12-07).
- **`/work`** ([work/page.tsx](src/app/work/page.tsx), [work-grid.tsx](src/components/minimal/work-grid.tsx)): **one 4:5 tile per project**. **Thumbnail treatment (Spencer picked it from a 7-option comparison, 2026-12-07): every tile is the same `#EFEFEC` card with a 7% inset and the image `object-contain` inside it** — nothing cropped, so the row reads as one set. He rejected cropping to the tile, square and 2:3 frames, no card at all, and a darker card. `walkthrough(..., tile)` picks which screen faces out on the grid without changing the order the walkthrough plays in (golf faces out on the round detail, slide 1). **Of the four thumbnails he only likes Yurr's cover**; the other three are waiting on better screenshots (see Outstanding asks) (`rack` layout, 4 across on desktop, 2 on phones) with name + line: Sleeve, Yurr Magazine, Schmenk Golf, SoundSauce. Then Tools and Elsewhere lists.
  - Clicking a tile opens the **lightbox/reader**: image left, the project's story right. Arrows sit beside the image (← hidden on an issue's cover, per Spencer), keys and swipe work, the open item is in the URL hash (`#sleeve/app`).
  - Sleeve and Schmenk Golf open as **walkthroughs** of bare app screens, each slide with its own caption. The Yurr tile links to `/work/yurr`.
  - Spencer rejected App Store marketing shots here ("looks bad"), record-sleeve framing ("gimmicky") and masonry of loose screenshots. Keep raw screens, one tile per project.
- **`/work/yurr`**: **the archive**, a newsstand: every issue's cover in even rows of 3 under "Vol. 02" / "Vol. 01", with "Issue NNN, @handle" and the cover tagline. Clicking a cover reads the whole carousel; the reader rolls into the next issue at the end. "See it on Instagram ↗" appears per issue once `post` URLs are filled in (Spencer still owes them).
- **`/work/[slug]`** (static): paragraphs, links, then every image (walkthrough slides flattened) with filename + caption; prev/next. Slugs: `sleeve`, `yurr`, `schmenk-golf`, `soundsauce`. `/work/dogleg` 308-redirects to `/work/schmenk-golf`.
- **`/about`** ([about/page.tsx](src/app/about/page.tsx)): **About** (titled "Liner notes" for a few hours on 2026-12-07; **Spencer renamed it to "About"** and asked for **no em dashes** in its copy — keep both) — the one page about Spencer rather than the work (added 2026-12-07: "give a little bit more of a sense of who I am"). Seven short paragraphs (`NOTES`) + a "Now" list (`NOW`), **written from his own answers to an interview** — the first draft, which invented a voice for him, was thrown out. Keep its facts in step with `/resume`, and don't rewrite it without asking him. It's the natural home for the 2–3 photos of himself he still owes.
  - **What it now says, and the facts behind it (his words, 2026-12-07):** he works at the PT clinic (his only income: opening tasks, rolling and stretching patients, keeping the clinicians set up and cleaned up after), makes apps and magazines in spare time, and **is going to be a teacher** — applying to MAT programs now, social studies, done fall 2028. Social studies because his degree is psychology; PE needs extra classes he can take free once teaching, so he'll dual-endorse after he starts. Almost everyone in his family teaches (dad, dad's parents, aunts and uncles; not his mom). He wants to be around kids, coach, and make a decent living. **He chose to be plain about not coding** — the page says outright that he doesn't write code and Claude Code does, and that he brings the idea, the design and the stubbornness; he picked that over a more self-assured framing, so keep it humble. Music: "lets me create what I want to hear, the same way the apps are things I wanted to use." What he wants a visitor to leave with: **that you can make whatever you want — we have the tools, so take advantage of what's around you.** **What the site is for (his words):** "I kind of just want the site to be an about me page and hopefully it's interesting enough so if the right person stumbles across it, I can get an opportunity somewhere." So: personal first, not a pitch — but it should still be able to carry an opportunity.
  - **More of his own answers (2026-12-07), all of it now on the page:** born in **Edmonds**, raised in **Spokane**; freshman year at Spokane Falls (the COVID one), last three years at Boise State, back to Seattle after graduating. He'd coach **football, basketball, baseball** — none of it yet. He thinks building will help him teach (classroom tools, or just cutting his own busywork). **Music:** the Boise State production certificate "opened my eyes to creating"; he took time off and **DJing pulled him back in this past year**; he makes remixes and original productions and **most of it stays with him**. **The first thing he ever tried to build was SoundSauce** — reverse-engineering sound proved too hard that early, so it became the Remix Lab; **the first thing that actually worked was the golf app**. **Yurr:** it's a **team of about seven in a Discord** — most of them find interviewees and write the questions, and there's a graphic designer in there too. **Clint and Spencer make the issues that get posted:** Clint interviews and posts, Spencer builds. He has never interviewed anyone — don't imply otherwise. There IS a graphic designer in the Discord, but **he doesn't touch Spencer's issues** (he mostly does Q&A creation), so "I design every issue" is true and stays. **Favorite issue: 018, Jaren (@ohthatsjuice__)** — he watched Juice's videos long before he took off, so designing his edition was full circle, and he thinks it's the best-looking one on the account; that's the archive intro now. **Yurr is getting a site of its own and he expects to help build it — deliberately left off this site until it's real** (his call, with the team kept vague rather than named).
- **`/resume`**: the canonical resume (edit work history here, not in a PDF). "Print / save as PDF" prints one clean letter page.
- **`/web`**: the studio sales page (see below).
- **`not-found.tsx`**: plain 404.
- **Share image** ([opengraph-image.tsx](src/app/opengraph-image.tsx)): 1200×630, paper + ink + the purple record, set in Geist Mono from `assets/GeistMono-Regular.ttf` (committed; `next/font` can't reach `ImageResponse`). Prerendered at build, so the font is read on the build machine. Also [sitemap.ts](src/app/sitemap.ts) and [robots.ts](src/app/robots.ts) (both added 2026-12-07; robots disallows `/admin` and `/api`).

## /admin/hub — internal data hub

**2026-10-06 (look):** the hub now uses the minimal theme too: `page.tsx` wraps it in `.minimal.hub` with the shared SiteHeader, and the `.hub` block in globals.css re-points the old dark token names (`--obsidian`, `--surface`, `--text-*`, `--accent`...) to the paper palette, so HubClient's classes didn't need rewriting. Kickers are no longer uppercase; corners are square. The minimal resets in globals.css live in `@layer base` with `:where()` so Tailwind utilities always beat them (unlayered CSS beats every utility).

**2026-10-06:** the hub tracks **Schmenk Golf, Sleeve, Personal Site, Job Scout** only. **2026-12-10:** Job Scout was retired (repo archived to `~/Archive/job-scout`, its PostHog alerts deleted) and removed from `PROJECTS`; the hub now tracks **Schmenk Golf, Sleeve, Personal Site**. SoundSauce (analytics removed 2026-09-14) and LeadHawk (retired) were taken out of `PROJECTS`; the per-app breakdown table filters to `PROJECTS` so their old events in the shared PostHog project don't show. Sleeve's key events now include `song_rated`.

This site also hosts Spencer's cross-project observability dashboard at `/admin/hub` (basic-auth gated). It is NOT part of the public sales surface and the impeccable rubric does not apply — it can use identical card grids, hero-metric layouts, and dense tables that would be banned on the marketing pages. It does keep the site palette so it doesn't look alien when you context-switch from `/`.

Pieces:
- [src/proxy.ts](src/proxy.ts) — HTTP Basic Auth gate on `/admin/*` and `/api/admin/*`. Next.js 16 renamed Middleware to Proxy — the file is `proxy.ts`, not `middleware.ts`. Returns 503 if `ADMIN_PASSWORD` isn't set.
- [src/app/admin/hub/page.tsx](src/app/admin/hub/page.tsx) + [HubClient.tsx](src/app/admin/hub/HubClient.tsx) — server shell + client component. Overview tab + one tab per project. Inline SVG sparkline (no Chart.js dep). `robots: { index: false, follow: false }`.
- [src/app/api/admin/](src/app/api/admin/) — three Route Handlers: `posthog-sql/`, `sentry-issues/`, `sentry-events/`. They proxy PostHog + Sentry server-side so credentials never reach the browser.
- [src/lib/hub/](src/lib/hub/) — `projects.ts` (PROJECTS config), `queries.ts` (HogQL templates), `format.ts` (flagEmoji, timeAgo, pluralize, eventKind), `types.ts`.

Env vars required in Vercel (Production + Preview):
- `ADMIN_PASSWORD` — the basic-auth password. Username is ignored; password is checked against this env var.
- `POSTHOG_PERSONAL_API_KEY` — `phx_…` Personal API key, scopes `query:read` + `project:read`. Distinct from the public `NEXT_PUBLIC_POSTHOG_KEY` capture key. Queries the shared project (`POSTHOG_PROJECT_ID`, default `310428`).
- `POSTHOG_SLEEVE_PERSONAL_API_KEY` — a SECOND `phx_…` Personal API key, scoped to **Sleeve's own project** (`473290`, org "Sleeve Inc."), `query:read`. Sleeve does not live on the shared project, so it needs its own key. **Until this is set, the Sleeve tab shows the "set the env var" pending panel** (the route returns 500, the client catches it). Optional `POSTHOG_SLEEVE_PROJECT_ID` overrides the `473290` default.
- `SENTRY_API_TOKEN` (optional) — Sentry tiles return empty without it.

**Do NOT mark any of these as "Sensitive" in Vercel.** The Sensitive flag restricts which environments the var can target and locks you out of Production. All Vercel env vars are encrypted at rest regardless of that toggle.

When adding a project to the hub: update [src/lib/hub/projects.ts](src/lib/hub/projects.ts) (add to `PROJECTS`, define `ProjectId`), and verify the new app's SDK registers `properties.app` with the same `id` string. Everything else (tabs, KPIs, breakdown, unified feed) derives from that config automatically.

**Cross-project sources (added 2026-06-25).** Most projects share one PostHog project, isolated by `properties.app`. A project with its OWN PostHog project (like Sleeve) sets `source: 'sleeve'` on its `Project` config. The query builders in [queries.ts](src/lib/hub/queries.ts) drop the `properties.app` filter when `source !== 'shared'` (it owns the whole project), and the [posthog-sql route](src/app/api/admin/posthog-sql/route.ts) maps each `source` to a `{projectId, key}` pair via its `SOURCES` map. To fold in another standalone project: add a `PosthogSource` value + a `SOURCES` entry (project id + a new `*_PERSONAL_API_KEY` env var), set `source` on the `Project`, and it inherits tabs/KPIs/feed automatically. Sleeve has no Sentry project wired (the Sentry fetch is org-wide and would mislabel LinkUp's issues under Sleeve), so its panel falls back to "PostHog `$exception` handles errors here." Sleeve is also NOT in the per-app breakdown table (that's the shared project's `app` split); it gets its own tab instead.

**Bot-city filter.** Every hub query excludes traffic from known cloud-provider data-center cities (Council Bluffs, Boardman, Warsaw) via the `BOT_CITIES` list at the top of [src/lib/hub/queries.ts](src/lib/hub/queries.ts). These cities only show scrapers, uptime monitors, AI crawlers, and security scanners — the tell is identical UAs, `/`-only pageviews, and no `$pageleave`. If a new city spikes with that fingerprint, add it to `BOT_CITIES` rather than fixing each query. Note: the raw PostHog project still contains the bot events — the filter lives in the hub layer only.

The legacy localhost hub (`data-hub.html` + `server.mjs`) was archived to `~/Archive/data-hub-local/` on 2026-12-10. The Next.js version is canonical — change queries here first.

## /web: the studio page

**2026-12-10: Spencer retired the Web Studio outreach** and the studio folder moved to `~/Archive/Web Studio/`. `/web` and the footer's "Hire me" link are still live; whether to keep them is an open question for Spencer.

[src/app/web/page.tsx](src/app/web/page.tsx): the front door for Spencer's web studio. Since 2026-10-07 it leads with **"Websites for creative spaces and local businesses"** (studios, tattoo shops, photographers first; Spencer pivoted the studio toward creative businesses). Same minimal design. Sections: intro + CTA, the problem, what you get, **Example** (one link), how it works, who builds it (→ `/work`), FAQ, closing CTA. The CTA is a `mailto:` that prefills business / current site / what they want / phone. Offer rules: free mockup first, price scoped in conversation (no rate card on the site), "live in about a week".

- **Example site:** `/web/examples/northbound-sound`, a made-up recording studio. It's a static file at `public/web/examples/<slug>/index.html`, served by a rewrite in [next.config.ts](next.config.ts). **Don't hand-edit it**: it's generated by the template in `~/Archive/Web Studio/template/` (`python3 build.py config.northbound-sound.json`), then copied here. It carries a banner saying the business is invented and is `noindex`. A made-up roofer (Cascade Ridge Roofing) exists in the studio folder but was taken off the site at Spencer's request.
- Mockups for **real** businesses are sent privately to the owner and never published here.
- Everything else about the studio (plan, leads, outreach agent, tracker, template) lives in `~/Archive/Web Studio/`; read its `HANDOFF.md`. This repo is public, so lead data never goes here.

## Lead-gen tooling (`scripts/`): superseded

`scripts/lead-finder.mjs` and `scripts/outreach-kit.md` are the July originals. **The current versions live in `~/Archive/Web Studio/tools/` and `outreach/`** (the lead finder there also treats an Instagram/Linktree/booking-only "website" as no website). Use those; these copies can be deleted.

## The projects (facts as of 2026-10-07)

Source of truth for each is its own repo's CLAUDE.md. Re-check before changing claims.

- **Sleeve** (`~/sleeve`): Letterboxd-style music app. Live on the App Store since 2026-06-26 (`id6779825854`), v1.0.2 released 2026-09-29. Albums *and* songs, shareable playlists, daily spin, weekly issue, taste twins. Numbers: 400+ people, 20+ countries (425 signups at the 09-29 read).
  - **The November 2026 UI overhaul ("direction F") is live** for every 1.0.2 user (OTA, 11-17 and 11-20): dark warm-cream palette, Geist only, a floating dock with a gold **Log (+)** sheet, Home = today's spins as a swipeable deck of records over one feed, Library opens on a **Diary** of tinted months, a profile color you pick. Built after a usage deep-dive found two groups (friends trading a daily song; strangers rating whole tracklists). The site's copy says so since 2026-12-07.
  - **The App Store rename to `Sleeve: Music Diary & Ratings` is PREPARED, NOT SHIPPED** (waits on the 1.0.3 build). Don't use the new name on the site yet.
  - ⚠️ **The six walkthrough screens in `public/projects/sleeve/screens/` show the RETIRED pre-overhaul look.** They're recreations from `~/sleeve/design/screenshots/v3/screens.py`, and that pipeline renders the old look too, so re-running it doesn't help. Replace them with real screenshots from Spencer's phone in the new look (home/spins deck, library diary, the Log sheet, an album, a profile) — see Outstanding asks.
  - **Walkthrough screens** (`public/projects/sleeve/screens/01-album … 06-profile.jpg`) are exported by `~/sleeve/design/screenshots/v3/screens.py`: the App Store builder's app-accurate screens without frame or headline, demo users (Maya, Jonah…), clean 9:41 bar. It needs Spencer's Mac (covers load from Apple's CDN): `cd ~/sleeve/design/screenshots/v3 && python3 screens.py --png` → `out/screens/`, then resize to 720w. These are recreations, not live captures; swap in real screenshots when Spencer takes them.
  - **Story** (in `story`, from Spencer's own answers 2026-10-06): group chats are food, sports and music; a friend bonded with a Sleeve user in China; no dev experience, "Claude Code as my architect", users' feedback made it better. The friend is unnamed ("a friend of mine") until Spencer OKs naming Ethan.
- **Yurr Magazine** (`~/Downloads/Yurr Magazine/`, everything in it is Spencer's design): Instagram interview magazine, made with @clintyurr; Spencer designs every issue and wrote the Python render toolkit. Keep the magazine's profane tagline off the site.
  - **On the site, 9 issues:** Vol. 02 = 018 Jaren @ohthatsjuice__, 017 Amon @amoninsta, 010 Jared @jwesttttttttt, 008 Oliver @ollybee, 006 Luvstruck @luvstruck, 005 Leallicna @leallicna; Vol. 01 = 020 Lyric @bestfilmer, 015 Andy @waitimgoated, and The Best Advice (compilation).
  - Exported from each issue's final folder at 1080w JPEG into `public/projects/yurr/<slug>/NN.jpg`. The Luvstruck 005 folder is an earlier draft; 006 is the one used.
  - Taglines are the cover lines in sentence case (Spencer approved sentence case "for now").
  - **How it started (his words, 2026-12-07):** he sent Clint an Instagram DM, they chopped it up, "the rest was history." **Coming:** Volume 3, a printed edition, and a site of Yurr's own.
- **Schmenk Golf** (`~/golf-app`): renamed LinkUp Golf → Dogleg → **Schmenk Golf** (trademark; never use "Dogleg" on the site). 1.3.0 relaunches it under the new name; don't link the App Store until it's live.
  - Walkthrough = 3 real screens from `~/golf-app/design/screenshots/raw/` (2 Play, 1 Round detail, 5 Log round), taken in July. Skip raw 3/4 (friends' real names) and 6 (says Dogleg). Spencer is taking fresh 1.3.0 screenshots.
- **SoundSauce Remix Lab** (`~/audio-analyzer-pro`, soundsauce.app): personal remix tool, one user. Paste a link → a local helper (yt-dlp/ffmpeg on :7331) pulls the track → Demucs stems → key, beat-tracked BPM and draggable **section labels** (intro/breakdown/buildup/drop/outro) → **To Live**, or **lock to the project's tempo *and* key**, rendered on the grid into Ableton's folder. Also a **sample finder** that ranks his own Apple Music playlists by fit (hear a match before paying to separate it) and a Vault. Cut down from a full platform in Sept 2026 on his instruction — that cut is the story the site now tells. No metrics claims.
  - Site still shows only the Remix Calculator shot. Still owed: paste-a-link mid-pull, the Stem Player with its sections strip, stems in Ableton, the sample finder, the Vault.

## impeccable skill

Installed locally at `.agents/skills/impeccable/` (gitignored). Its old 20/20 rubric was written for the previous dark design; use it for critique, but the minimal design rules above win where they disagree.

## Outstanding asks from Spencer (as of 2026-12-07)

He's gathering these; integrate each as it arrives.

**Thumbnails (2026-12-07): Spencer likes only the Yurr tile. The shot list he was given, best-first — the FIRST of each set is the one meant to face out on /work:**
- **Sleeve** (his phone, overhaul look): 1. the Library **Diary** (tinted month cards + cover strips) — the tile; 2. Home with the spins deck; 3. an album page in its colors; 4. the Log (+) sheet open; 5. a profile in its chosen color. No friends' real names.
- **Schmenk Golf** (his phone, 1.3.0): 1. the **satellite hole map** with distances — the tile; 2. a round in progress with live scores; 3. mid-round scoring; 4. GPS + "plays like"; 5. the round card. Initials only for playing partners.
- **SoundSauce: DONE for two of them (2026-12-07), captured by Claude through Spencer's own Chrome** — `sample-finder.jpg` (the tile) and `calculator.jpg`. **How, so it can be repeated:** the Chrome window only gives a 1440×688 viewport, which letterboxes badly in a 4:5 tile, so set `document.documentElement.style.zoom='0.6'` on the page, screenshot at scale 1, then crop to the content column (x 412–1052) for a near-square image that fills the frame. Hover the cursor into a corner first or it shows up in the shot. **Rename an image rather than overwriting it** — Next's optimizer and the browser both cache by URL and will keep serving the old bytes. Still owed, and it needs the Lab UNLOCKED (Claude will not type his password): the **Stem Player with the sections strip**, paste-a-link mid-pull, and stems on the grid in Ableton.
- **Tried 2026-12-07 and blocked:** both Vault tracks (Message in a Bottle, Just Dance) open the Lab with "The original upload is no longer available", and the vault index itself 403s. The stems are still listed but the source audio behind them is gone, so there is nothing for the Stem Player to draw a sections strip over. **The shot needs a freshly loaded track** — and Claude will not start one, because a pull plus separation costs a Replicate run.
- He can also just open the Lab in Chrome and let Claude capture those through the browser.

**Blocking the biggest gap — the site shows a retired version of Sleeve:**
- [ ] **Real Sleeve screenshots in the overhaul look**, from his phone: home with the spins deck, the Library diary, the Log (+) sheet, an album page, a profile. 720w JPEG into `public/projects/sleeve/screens/`, then rewrite the walkthrough captions in [work.ts](src/lib/work.ts). The old recreations are still in place until these land.

**To finish the work page:**
- [ ] **Schmenk Golf:** fresh 1.3.0 screenshots (mid-round scoring, GPS + "plays like", hole map, caddie book, round card). Its `story` is written from his answers (2026-12-07): the first thing he built that worked, it's for him and his buddies, and **rounds go live so you can watch friends' scores come in hole by hole** — that live round is the thing he's proudest of in it.
- [ ] **SoundSauce:** the 4–5 shot walkthrough above. `story` is written, and what he's made with it is answered: **a Message in a Bottle remix**, the first thing he finished in the Remix Lab. He DJs at home.
- [ ] **Yurr:** the Instagram post URL for each of the 9 issues (fill `post` in `issue(...)`). How it started, his role and his favorite issue are all answered and on the page now.
- [ ] **Real Sleeve screenshots** someday (own account or demo users, no friends' names), to replace the recreations.

**For the rest of the site:**
- [ ] **Work grid:** his photography (6–15) and other design pieces (posters, logos, graphics). They'd join /work as more tiles.
- [ ] **Photos of himself** — he's looking for some (2026-12-07). They go on `/about`, and maybe the home page.

**Older, still open:**
- [ ] Case studies for design-job applications (Sleeve's album colors, Schmenk Golf's strip-down, Yurr's design system).
- [ ] Sleeve's App Store rating on the resume (removed 2026-10-06; re-add if still true).
- [ ] "Now" paragraph, testimonials.
- [ ] Sierra Music (his grandpa Bob Curnow's sierramusicstore.com) as a possible flagship client.

**Decided (don't re-ask):** the friend in Sleeve's story stays **"a friend of mine"** — Spencer decided 2026-12-07 not to name Ethan; the liner notes say he's becoming a teacher and that he doesn't write code — both his call, both stay; one-line bio stays "Makes apps and magazines in Bellevue, WA."; Instagram link is @spencer.curnow; footer "Hire me" (not header) for /web; round album art; Yurr taglines in sentence case for now.

## Shipped on 2026-12-07

- **Sleeve caught up to the November overhaul** in copy: new one-line, a body paragraph on the rebuild (diary, Log sheet, spins deck, profile color), and a story paragraph about reading usage and tearing the interface down. Resume notes match. Screens are still the old look (see Outstanding asks).
- **SoundSauce rewritten as the Remix Lab**: sections on a draggable timeline, locking stems to the project's tempo *and* key, the sample finder — plus a `story` about cutting it from a platform down to four features. Resume entry replaced (it still described the 2025 social platform with Stripe).
- **New `/about` — "Liner notes"**: the clinic, the teaching degree, building without writing code, music, how Yurr started, and what he wants people to leave with — plus a "Now" list. Linked from the header nav and from the footer's "Liner notes" label. The first version was written *for* him and he rejected it; the one that shipped is his own answers to an interview, so treat the copy as his.
- **Polish:** a real share image (`opengraph-image.tsx`, paper + the purple record in Geist Mono) with Twitter card metadata — links to the site previewed as nothing before; `sitemap.ts`; `robots.ts`; Yurr's resume count fixed to nine issues across both volumes.

**Then a look pass, same day:**

- **One frame per work tile** — the thumbnail treatment he picked from seven (see /work above). The scratch comparison page at `/thumbs` was deleted once he chose.
- **Labels down the left of `/about`**, one per paragraph, like credits on a sleeve. The page was renamed from "Liner notes" to **About** and every em dash taken out, both his call.
- **The home row held together** on a wide screen (`max-w-[1180px]`), and the duplicate "Elsewhere" list dropped from `/work` — the footer already carries those links.
- **Real SoundSauce shots** captured through his own Chrome: `sample-finder.jpg` facing out on the grid, `calculator.jpg` as the second slide. The old `calc.jpg` is gone.
- **The home intro and the tracklist `short`s** (see `/` above), and the footer's prose wrap.

**Measured while we were in there, so nobody re-litigates it:** the site is already fast — 25–59 KB of HTML a page, four images above the fold on the heaviest one, all lazy. The only real weight is JS: **~815 KB uncompressed on `/`, of which PostHog is 188 KB** on a page whose content is 25 KB. If the personal-site numbers in the hub ever stop being worth reading, that is the thing to cut or defer. `framer-motion` and `lucide-react` are still in `package.json` and still unimported.

## Shipped on 2026-10-07

- **/work rebuilt:** one tile per project; Sleeve and Golf walkthroughs of raw screens; App Store marketing images removed from `public/`.
- **/work/yurr:** the newsstand archive of all 9 issues, with a reader that plays each carousel and rolls into the next. Arrows sit beside the magazine; no ← on a cover.
- **Home:**
  - Round album label as big as possible (r=200).
  - Record spins 30% slower.
  - Small record on phones/tablets.
  - Spin refreshes from the browser on every load.
- **Footer:** Instagram and Hire me added; links wrap on phones.
- **/web:** creative-spaces pivot; Northbound Sound example.
- All of it pushed and checked live.

## Shipped on 2026-10-06 — the minimal redo

Branch `redo-minimal`, merged to main. Replaced the dark animated landing, the four headliner case studies, Stats/About/Approach/Journey/Skills sections, navbar, footer, `web-landing.tsx`, and `components/ui/*` with the minimal pages above. Added live "spinning today" from Sleeve, `src/lib/work.ts`, the 404 page, the dogleg redirect. Resume gained Yurr Magazine and lost the dead leadhawk.org link. Every "Dogleg" mention is gone from the site. Verified in the browser pane against `npm run dev` (real spin rendered) and with a production `next build`.

## Shipped on 2026-07-20

- **Multi-page restructure: landing + `/work` + case studies.** See "Page architecture" above for the full map. Landing lost the three full headliner sections and the Projects bento, gained the compact SelectedWork teasers; `/work` index (three grouped silhouettes) and four case studies (`sleeve`, `yurr`, `dogleg`, `soundsauce`) went up. Case-study enrichment drew on a fresh repo survey: Sleeve's Daily Spins, Dogleg's caddie book/multi-tee/plays-like, Yurr's Python pipeline, SoundSauce's full-SaaS build (kept metric-free per the ban). `projects.tsx` deleted. Verified: all 8 routes 200, clean `next build` (15/15 static), no horizontal overflow, single h1 per case page.
- **`/web` local-services landing page + lead-gen tooling** (see their own sections above). Lead-finder ran real sweeps: Bellevue plumbers test + a 3-category × 3-city sweep, 110 unique leads in `leads-sweep/` (gitignored). Cloudflare bot-walls taught the scraper its `protected`/`unknown` tiers.
- **All of the above pushed and verified live on production** (all 8 routes 200 on spencercurnow.com). Post-restructure audit: 20/20 across `/`, `/work`, and all four case pages. Navbar SC logo fixed to link home from any page (was `href="#"`).
- **Business context behind today's work:** Spencer is starting a freelance push, building websites for local-services businesses (his chosen niche) to earn extra income. The funnel: lead-finder CSV → outreach-kit templates → spencercurnow.com/web → free mockup → scope-in-conversation. His next manual steps: verify top leads by phone-checking their sites (Porter Family Roofing, Alpha Plumbers, the no-HTTPS roofers), then send first emails.

## Shipped on 2026-07-14

- **LinkUp Golf → Dogleg rebrand + pivot reflected across the site.** Spencer rebuilt the golf app: renamed to **Dogleg**, tore down the marketplace/social-network thesis, and reframed it as a personal GPS + scorecard round tracker (see "Dogleg integration"). Site updated to match, framed as **craft evidence** (Spencer's call), not a marketplace pitch:
  - **FeaturedProject** ([featured-project.tsx](src/components/featured-project.tsx)) — title `LinkUp Golf → Dogleg`; `id="linkup" → id="dogleg"` (nothing else referenced it); new serif tagline + body (tap-to-score, GPS distance w/ wind+elevation, satellite hole maps, USGA handicap, shareable cards, crew feed; the dead "2 spots Saturday 8am" marketplace copy is gone); stats `Launched/Platforms/Built → Status:Live on iOS / Built:Solo / Scoring:GPS+USGA`; stack pill `Edge Functions → Apple Maps`; ambient gradient forest+camel → fairway-green `#1E5B45` + under-par-red `#C2402B`; screenshots swapped to `/projects/dogleg/{feed,login,play}.png` (branded welcome screen center, Spencer's call); primary link `linkupgolf.org → dogleg.spencercurnow.com` (App Store id unchanged).
  - **New screenshots**: `dl-{feed,scorecard,play,friends}.png` from `~/golf-app/assets/landing/`, resized to 640w → `/public/projects/dogleg/`. Old `/public/projects/linkup/` (feed/scorecard/marketplace) removed.
  - **Copy elsewhere**: hero terminal `linkup-golf/ → dogleg/` ([hero.tsx](src/components/hero.tsx)); Journey timeline entry → "Dogleg · iOS launch" noting it launched as LinkUp Golf ([journey.tsx](src/components/journey.tsx)); Projects intro + Project-Hub blurb LinkUp → Dogleg ([projects.tsx](src/components/projects.tsx)); resume shipped-products entry rewritten to Dogleg ([resume/page.tsx](src/app/resume/page.tsx)).
  - **Hub (display only, join keys preserved)**: `label 'LinkUp Golf' → 'Dogleg'` and refreshed `keyEvents` to what the current app emits (`signup_completed`, `round_completed`, `round_card_shared`) in [projects.ts](src/lib/hub/projects.ts); Sentry card `sub="LinkUp Golf" → "Dogleg"` ([HubClient.tsx](src/app/admin/hub/HubClient.tsx)). The `id: 'linkup_golf'` and `SENTRY_ORG = 'linkup-golf'` stay — the app still tags `app: 'linkup_golf'` / reports to the `linkup-golf` Sentry org.
  - **Timing note**: the "Dogleg: Golf" App Store rename (1.2.0) was in review on 2026-07-14, going live ~2026-07-15; until then the store page briefly still reads "LinkUp Golf App" while the site says Dogleg. The App Store URL resolves by numeric id regardless.

## Shipped on 2026-07-13

- **Real Sleeve traction numbers on the site.** Spencer supplied: 5.0★ (from 4 ratings), 350+ users, 20+ countries, 2,750+ albums logged. Wired in, distributed so no surface repeats another:
  - FeaturedSleeve stat block: `Status / Platform / Built` (3-up) → 2×2 dl: `Status / Live on iOS` · `Users / 350+` · `Countries / 20+` · `Albums logged / 2,750+` ([featured-sleeve.tsx](src/components/featured-sleeve.tsx), `grid-cols-2`). Spencer asked to keep the explicit "Live on iOS App Store" status, so it stayed as the first tile alongside the traction numbers.
  - Stats band tile: `Sleeve / Newest launch, live on iOS` → `5.0★ / Sleeve's App Store rating` ([stats.tsx](src/components/stats.tsx)).
  - Hero terminal: `→ sleeve live on the app store` → `→ sleeve: live on the ios app store` ([hero.tsx](src/components/hero.tsx)).
  - Resume: appended "350+ users across 20+ countries, 2,750+ albums logged, rated 5.0★." to the Sleeve notes ([resume/page.tsx](src/app/resume/page.tsx)).
  - Rating shown as "5.0★" without the 4-count (honest value, small count held off). Verified in browser preview: all values present in the live DOM, resume route confirmed, no console errors.

## Shipped on 2026-06-26

- **Sleeve is live on the App Store.** Flipped all "TestFlight beta / in review" copy to live-on-iOS. FeaturedSleeve stats now read "Status / Live on iOS" + "Platform / App Store"; the static "In App Store review" pill became a real "Download on the App Store" link to <https://apps.apple.com/app/id6779825854>. Hero terminal line + body copy and the Stats band tile updated to match. Verified in the browser preview: no "TestFlight"/"beta" left in `src/`, link href confirmed.

## Shipped on 2026-06-25

- **Two new headliners added; LinkUp demoted to third.** New page order: Hero → Sleeve (01) → Yurr Magazine (02) → LinkUp (03) → Stats → … Spencer's explicit hierarchy call.
- **FeaturedSleeve** ([featured-sleeve.tsx](src/components/featured-sleeve.tsx)) — Sleeve as headliner 01, phones-left/text-right, green+purple album-wash ambient. Status held honestly at "TestFlight beta / in App Store review." See "Sleeve integration."
- **Magazine** ([magazine.tsx](src/components/magazine.tsx)) — Yurr Magazine as headliner 02, horizontal snap-scroll carousel of real issue slides. See "Yurr Magazine."
- FeaturedProject got `id="featured"` → `id="linkup"` and a "Featured Work / 03" eyebrow; hero copy + terminal now lead with Sleeve; Stats "latest launch" tile now points at Sleeve.
- Assets: Sleeve screens in `/public/projects/sleeve/`, Yurr slides in `/public/projects/yurr/`.
- Verified via `next build` (clean TS + components) and `next start` (all images 200, album.png included).
- **Not yet run:** `/impeccable audit` on the two new sections (do this next to confirm 20/20 holds).

## Shipped on 2026-05-28

- PostHog analytics wired in, tagged `app: 'personal_website'` against the shared LinkUp Golf project. Provider at [src/components/PostHogProvider.tsx](src/components/PostHogProvider.tsx).
- Repo pushed to GitHub (`Schmenkie/personal-website`, public).
- Vercel project created, env vars set, deploy live at https://spencercurnow.com.
- `spencercurnow.com` bought at Cloudflare, DNS pointed at Vercel via auto-configure (CNAME flattening on apex). `www` redirects to apex.
- Page reorganized to proof-first flow (FeaturedProject moved to position 2; About moved to position 5).
- Writing/Blog section deleted.
- About interests expanded: added Cooking (ChefHat), Golf (Flag), Outdoors (Mountain).
- `/admin/hub` shipped — see "/admin/hub — internal data hub" above. Replaces the localhost-only dashboard that used to live at `~/data-hub/data-hub.html`.
- PostHog ingest verified — `app = personal_website` events flowing (pageviews, web-vitals, pageleaves).
- Favicon swapped from the scaffolded Vercel triangle to a `SC` monogram: terracotta `#D97757` rounded square, Georgia bold `#F5EFE8` mark. Delivered as [src/app/icon.svg](src/app/icon.svg) — Next.js handles the `<link>` injection. Removed the old `favicon.ico`. Don't reintroduce one; SVG wins on quality at every size.

## Don't

- Don't claim metrics for SoundSauce or LeadHawk. They're past shipped work, not active products. Never link LeadHawk (the app is dead).
- Don't use the name "Dogleg" anywhere public. It's Schmenk Golf.
- Don't add color, cards, badges, gradients, icons or scroll animations to the public pages. Restraint is the design.
- Don't write `electronic music production` — the certificate is just "Music Production."
- Don't put lead data (CSVs) in this repo; it's public.
- Don't commit `.claude/settings.local.json` or `.agents/`. Both are gitignored.
- Don't show friends' real names (screenshots with friends lists or feeds of real people).
- Don't put App Store marketing screenshots (headlines, phone frames) on /work. Raw screens only.
- Don't publish mockups of real businesses on this site; only clearly made-up examples.
- Don't hand-edit `public/web/examples/*`; regenerate from the Web Studio template.
