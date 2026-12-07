# spencercurnow.com

My personal site: who I am, what I've made, and how to reach me.
Live at **[spencercurnow.com](https://spencercurnow.com)**.

I don't write code. Claude Code writes it; I bring the idea, the design, and
the stubbornness to keep going until it works the way I pictured it. The site
says as much on its [About](https://spencercurnow.com/about) page, so it may
as well say it here.

## The design

One monospace face, a paper background, and almost nothing else. Headings are
the same size as body text; hierarchy comes from order, spacing and a muted
grey, never from size or weight. No cards, badges, gradients, shadows or scroll
animations. The only colour is one purple, on the favicon and the record.

- **Type** Geist Mono, 13px / 18px, weight 400
- **Colour** paper `#FBFBF9`, ink `#111111`, muted `#6B6B66`, purple `#7A2FF2`
- **Motion** the spinning record and its tonearm, and a 150ms hover on
  thumbnails. All of it off under `prefers-reduced-motion`.

Every public page wraps its content in `.minimal`; that block lives at the
bottom of [`globals.css`](src/app/globals.css).

## Running it

```bash
npm install
npm run dev     # localhost:3000
npm run build
npx eslint src
```

Next.js 16 (app router), React 19, Tailwind v4, deployed on Vercel. Note that
Next 16 renamed Middleware to Proxy, so the file is `src/proxy.ts`.

## Where things are

| | |
|---|---|
| [`src/lib/work.ts`](src/lib/work.ts) | Every project, its copy, links and images. The single source; the pages all read from it. |
| [`src/components/minimal/`](src/components/minimal) | The shared pieces: header, footer, the record player, the work grid. |
| [`src/lib/spin.ts`](src/lib/spin.ts) | Reads my latest daily spin from [Sleeve](https://apps.apple.com/app/id6779825854) so the turntable on the home page plays whatever I last listened to. If it fails it renders nothing, so the page can't break over it. |
| `src/app/admin/` | A private dashboard of usage and errors across my apps. Basic-auth gated, `noindex`, and it needs environment variables this repo doesn't carry. |

## The things on it

- **[Sleeve](https://apps.apple.com/app/id6779825854)** a music diary for iOS
- **Yurr Magazine** an interview magazine on Instagram, made with @clintyurr
- **Schmenk Golf** GPS and a scorecard for my dad's weekly golf group
- **SoundSauce** a remix tool: paste a song link, get stems, key, BPM and sections

The code is public because there's nothing in it worth hiding. The writing and
the design are mine; please don't lift them wholesale.
