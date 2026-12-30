# Top Rhododendrons — site

Next.js 16 (App Router, TypeScript), a port of the approved mockup (`../mockup-v3/block-mockups/waarom-kweker`).
Design values: `../DESIGN.md`. Product rules: `../PRODUCT.md`. Port log: `../MIGRATION.md`.

```sh
npm ci
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck && npm run check:tokens
npm test             # checkout logic (lib/checkout), Node 22.18 or newer
node scripts/build-share.mjs          # rebuild public/share/ after a photo of a variety or the field has changed
node scripts/build-garantie-pdf.mjs   # rebuild public/aangroeigarantie.pdf from /garantie/ of a running site
```

## Layout

| Path | What |
|---|---|
| `app/` | routes; `layout.tsx` holds the header, footer and cart drawer; `globals.css` the type steps and base |
| `styles/tokens.css` | every design token (DESIGN.md) |
| `components/` | shared components: Header, Footer (CurrentLink), CartDrawer, Button, Card, Choice (ChoiceTile, OptionCard), Field, QtyStepper, Breadcrumb, VarietyCard, BuyBar, OtherVarieties, the document frame `doc/`, icons; page parts in `components/<page>/` |
| `content/` | all copy, prices, terms, image paths; pages in `content/pages/` |
| `lib/` | `cart.ts` (cart store and drawer), `format.ts` (euro, sizes), `checkout/` (dates, holidays, postcodes, form rules, totals; tested) |
| `public/img/` | photos and logos from the mockup; `public/aangroeigarantie.pdf` |
| `public/_img/` | generated responsive WebP and AVIF variants; ignored by git and rebuilt automatically before dev/build |
| `public/share/` | the pictures beside a shared link, 1200 × 630; made by `scripts/build-share.mjs` |
| `scripts/` | review tools (below) |

The site uses Next.js static export (`output: 'export'`, `trailingSlash: true`); `npm run build` writes the deployable
site to `out/`. `npm start` serves that directory on port 3000, including slash redirects and the exported 404 page.
The preview on DigitalOcean App Platform is described in `../.do/app.yaml` and rebuilds on every push to `main`
(address and commands: `../MIGRATION.md`).
The custom `next/image` loader (`lib/image-loader.ts`) serves WebP copies (quality 80) at every width Next asks for below
the source width (`lib/image-widths.json`, shared with `next.config.ts`); from the source width up it serves a full-size
copy when that is at least 20 % lighter, otherwise the original. SVG files are served as they are.
`scripts/build-images.mjs` prepares the copies with `sharp` in `predev` and `prebuild`; source dimensions are kept in
`content/image-sizes.json` (in git) so a clean checkout typechecks before building.
The main photo of a page is a `<LeadPhoto>` (`components/LeadPhoto.tsx`), not an `<Image priority>`: AVIF with the WebP
copies behind it, first in line. Its file has to match `LEAD` in `scripts/build-images.mjs`, which makes the AVIF copies.
Indexing is disabled by `site.indexable` in `content/meta.ts`; flip it to `true` when the public site launches.

For search engines: every page takes its title, description and canonical address from `pageMeta(route, meta)`
(`lib/page-meta.ts`), the checkout pages from `hiddenMeta(meta)`. A new page also goes into `app/sitemap.ts`. Prices, sizes,
addresses and opening hours reach the structured data from `content/` (`lib/structured-data.ts`, `components/JsonLd.tsx`).

Rules: components use tokens only (no raw hex), the breakpoints 600 / 861 / 1100 and the listed exceptions, and never
hard-code copy or prices. `npm run check:tokens` enforces the mechanical part.

## Review tools

Chromium cannot start inside the macOS sandbox of the agent shell; run these outside it.

```sh
# block-by-block comparison with the mockup (pairs in .review/<page>/<width>/)
node scripts/compare.mjs --mock index --site http://localhost:3000/ [--widths 360,390,768,1024,1440] [--sel "#hero,footer"] [--full]
node scripts/compare.mjs --mock index --site http://localhost:3000/ --state menu|cart|cartfull --sel viewport --widths 390
# accessibility and layout audit: horizontal scroll, axe WCAG 2.2 AA incl. contrast, focus ring, target sizes
node scripts/audit-page.mjs http://localhost:3000/ [360,390,768,1024,1440]
# computed styles of a mockup block (or a site block, with a URL)
node scripts/mock-styles.mjs index '#hero' 390 [depth] [--state=menu|cart|cartfull]
# screenshots
node scripts/shots.mjs <url> <dir> [widths]      # full pages
node scripts/slices.mjs <url> <dir> <width>      # a long page in screen-sized slices
node scripts/smoke-shell.mjs <url>               # header menu and cart drawer
```
