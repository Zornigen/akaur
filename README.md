# alexkaur — personal site

React + Vite + TypeScript. No SSR, no backend, no CSS framework, no animation
library. Three runtime dependencies: `react`, `react-dom`, `react-router-dom`.
Builds to a static `dist/` and deploys to GitHub Pages.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # typecheck + static build into dist/
npm run preview  # serve dist/ locally
```

## Routes

| Route       | What it is                                                                                     |
| ----------- | ---------------------------------------------------------------------------------------------- |
| `/`         | The career, in order: hero → 01 Serious Engine → 02 graphics experiments → 03 OmniChaos → 04 HardLC → 05 experience → 06 the chain → 07 the stack → 08 why rebuild → 09 Unchaos → 10 today → position → end. |
| `/unchaos`  | Deep dive: why a separate product rather than a successor to HardLC, the kept/changed ledger, what carried over from the live game, where the work went. Assumes `/` was read first. |
| `/systems`  | Selected engineering stories, collapsed by default.                                              |
| `/wishlist` | Birthday wishlist. `noindex`, and excluded from the sitemap.                                     |

## The narrative rule

Unchaos is the **climax**, never the premise. The visitor should already know
that this person has been inside engines, graphics, live servers and
infrastructure for years before Unreal Engine is mentioned at all — otherwise
the rebuild reads as a first project instead of a conclusion.

Sections carry `data-era`, and the accent colour drifts with the story: cold
steel (someone else's engine) → pale lab → amber early web → ember production →
gold present day. The backdrop canvas uses the same five stops, so the whole
page warms up as the career progresses. If you add a section, give it an era.

## Two languages

English and Russian, switched in the header, remembered in `localStorage`, and
guessed from `navigator.language` on a first visit. There is no `/ru` route —
the language is a preference, not a URL.

Every visible string is a pair:

```ts
import { l } from "@/i18n";

head: l("I build online games.", "Я делаю онлайн-игры."),
```

Components resolve them with `const t = useT()` and `{t(someString)}`.
`**bold**` and `*italic*` work inside any copy string; `\n` in a headline
becomes a line break.

Adding a third language means widening the `Lang` union in `src/i18n/index.tsx`
and adding a key to every `l()` — deliberately tedious, so nothing goes
untranslated by accident.

## Editing content

**No user-facing text lives in a component.** All of it is under `src/content`:

| File                      | Contains                                                        |
| ------------------------- | --------------------------------------------------------------- |
| `content/site.ts`         | Name, tagline, email, status board, asset slots.                 |
| `content/story.ts`        | Every sentence on the main page, in narrative order.             |
| `content/journey.ts`      | The chain: each problem and the layer it forced open.            |
| `content/stack.ts`        | The twelve layers of the byte → player spine.                    |
| `content/unchaos.ts`      | `/unchaos` — ledger, pillars, systems, timeline.                 |
| `content/systems.ts`      | `/systems` — the stories.                                        |
| `content/wishlist.ts`     | `/wishlist` — items, categories, want levels.                    |
| `content/seo.ts`          | Per-route `<title>` and description.                             |
| `i18n/ui.ts`              | Interface labels: nav, buttons, captions, aria strings.          |

### Project status

`status` in `content/site.ts` drives section 09 and the `/unchaos` header.
Update `headline`, `window` and `lines` as Unchaos moves.

## Replacing the placeholders

Asset slots are declared in `plates` at the bottom of `content/site.ts`. Until a
`src` is set, `<Plate>` renders a marked placeholder. No stock imagery is ever
substituted.

To fill one:

1. Drop the file in `public/media/` (e.g. `public/media/unchaos-hero.mp4`).
2. Set `src: "/media/unchaos-hero.mp4"` on that plate.
3. For video keep `kind: "video"` — it renders muted, looping, `playsInline`.

Filled: `seriousShot`, `omniShot`, `uiShot` — WebP under `public/media/`.
Still waiting: `hardlcShot`, `unchaosHero`, `legacyShot`, `unrealShot`,
`worldShot`, `unrealUiShot`, `vfxShot`, `toolShot`.

`uiShot` is the **live client's** interface and `unrealUiShot` is the Unreal one.
They are separate slots on purpose — the deep dive must not illustrate CommonUI
work with a legacy screenshot.

`legacyShot` and `unrealShot` are the two halves of the scroll wipe. Use the
**same location in both** if you can — the comparison is the entire point of
that section.

`public/og.svg` is the social card and `public/icon.svg` the favicon. Both are
hand-drawn SVG; replace them when there is real key art.

## Wishlist items

```ts
{
  id: "monitor",                    // unique, any string
  name: l("…", "…"),
  comment: l("…", "…"),             // your voice, one or two sentences
  price: "≈ €550",                  // free text — any currency
  link: "https://…",                // optional; without it the card shows no link row
  want: 3,                          // 1 would be nice · 2 yes please · 3 actively thinking about it
  category: "tech",                 // an id from `categories`
  image: "/media/wish/x.jpg",       // optional; falls back to a monogram tile
  state: "reserved",                // optional: "reserved" | "gifted" — dims the card, hides the link
}
```

No database. Reservation is a flag you flip in the file.

## The backdrop

`components/Backdrop.tsx` is one fixed canvas behind every page. It draws a
perspective wireframe that reads as a landscape at the top of the document and
flattens into an engine grid as you descend; the accent drifts ember → steel →
gold with scroll depth, and a few pulses travel toward the viewer once you are
past the hero.

It is the only always-on animation on the site: one rAF loop, DPR capped,
geometry halved on coarse pointers, parked when the tab is hidden, and frozen on
a single frame under `prefers-reduced-motion`.

## Motion notes

- One `IntersectionObserver` drives every reveal (`components/ScrollFX.tsx`).
  It also reveals anything a fast flick carried past the viewport, so nothing
  can get stranded invisible.
- Wipe-up headings put their clip on an inner `.maskline` span, never on the
  observed element — a clipped element reports zero intersection area and would
  never reveal. See `components/Reveal.tsx`.
- `StackSpine` and `Transformation` each run their own rAF-throttled scroll
  listener and write CSS variables instead of re-rendering.
- `prefers-reduced-motion` collapses both sticky sections into static layouts
  and freezes every canvas.
- Nothing on the site fires off a stage change in `Transformation`. A glitch
  lived there twice — on the frame it collapsed both pictures, on the seam it
  made the line blink — and both times it flashed while the reader was
  comparing the two eras. If you add an effect there, it must not key off the
  progress ruler.

## Deploying to GitHub Pages

Push to `main`. `.github/workflows/deploy.yml` builds and publishes `dist/`.
In the repository settings, set **Pages → Build and deployment → Source** to
**GitHub Actions** once.

The build emits everything Pages needs: a `<route>.html` per route, `404.html`,
`.nojekyll`, `robots.txt` and `sitemap.xml`.

**Adding a route means adding it to `ALL_ROUTES` in `vite.config.ts`** (and to
`ROUTES` too, unless it should stay out of the sitemap). Pages has no rewrite
rules: a path with no file behind it falls through to `404.html`, which renders
correctly but answers HTTP 404. Browsers do not care, crawlers and link
unfurlers do.

The files are flat (`unchaos.html`), not directories (`unchaos/index.html`),
because Pages serves the flat form at `/unchaos` with a plain 200 while the
directory form 301s to `/unchaos/` — a redirect on the exact URL the sitemap
advertises.

### The domain

`site.config.json` at the repo root is the single source of truth:

```json
{ "url": "https://akaur.net", "domain": "akaur.net" }
```

- `url` feeds canonical links, OG tags, JSON-LD and the sitemap.
- `domain` is the bare host written into `dist/CNAME` on every build. It has to
  match the domain set under **Settings → Pages → Custom domain**, or the next
  deploy silently unsets it there.

The apex is the canonical origin. DNS lives at the registrar:

| Type  | Host  | Value                                                       |
| ----- | ----- | ----------------------------------------------------------- |
| A     | `@`   | `185.199.108.153` `.109.153` `.110.153` `.111.153` (all four) |
| AAAA  | `@`   | `2606:50c0:8000::153` `:8001::153` `:8002::153` `:8003::153`  |
| CNAME | `www` | `zornigen.github.io.`                                        |

The `www` record is optional but worth having: GitHub redirects it to the apex,
so a typed `www.` never dead-ends. Once the records resolve, tick **Enforce
HTTPS** — the certificate is issued by GitHub and needs DNS live first.

Deploying to `username.github.io/repo` instead would need `domain: ""` and
`base: "/repo/"` in `vite.config.ts`.

## SEO without a server

`index.html` carries the static title, description, OG and JSON-LD that link
unfurlers read — they do not run JavaScript, so those tags have to be in the
HTML. `components/Seo.tsx` then keeps the live document honest per route and per
language.

The per-route HTML files are byte-identical copies, so every route unfurls with
the site-level title and card rather than its own. Fixing that means either
rendering the routes at build time or patching the tags per file — worth doing
if a specific page ever needs to be shared on its own, not before. This is the
one real trade-off of dropping SSR, and for a four-page personal site it is the
right one.
