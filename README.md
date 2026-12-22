# Field Manual, Vol. 01 (Nuxt)

Hasan Ahmed's portfolio, rebuilt as a Nuxt 4 app.

## Run

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm generate   # static site in .output/public (on Netlify: dist)
pnpm og         # redraw the share images and PNG icons (needs Chrome and Node 24)
```

## Layout

| Path | What lives there |
|---|---|
| `app/pages/` | One file per route: `/`, `/about/`, `/work/`, `/research/`, `/now/`, `/notes/`, `/notes/data-fetching-nuxt-4/`, `/commits/`, `/education/` |
| `app/data/` | Page content as typed data (entries, timelines, notes, nav, contact) |
| `app/components/site/` | Masthead, nav rail, mobile menu, theme toggle, contact links |
| `app/components/ui/` | Shared page scaffolding: section, marginalia, dateline, headings, sub-blocks |
| `app/components/<page>/` | Pieces specific to one page (work entries, papers, GitHub heatmap, homepage chapters …) |
| `app/composables/` | Theme, reveal stagger, SEO, GitHub fetch, notes filter, scroll loop, scroll-craft engine |
| `app/assets/css/field-manual.css` | The design system (tokens, masthead, nav), loaded globally |
| `app/assets/css/pages/*.css` | Each page's own stylesheet, scoped to that page's body class |
| `app/vendor/scrollcraft.js` | The scroll-craft engine, unedited |
| `shared/routes.ts` | The list of pages, used for prerendering, the sitemap, breadcrumbs and share images |
| `server/routes/sitemap.xml.ts` | Builds `/sitemap.xml` during `pnpm generate` |
| `scripts/og-images.mjs` | Draws `public/og/*.png` (link previews) |

## How the static site maps across

- **Page styles** are the static pages' `<style>` blocks, scoped with
  `:where(body.p-<page>)` so they cannot leak between pages during client-side
  navigation without changing any selector's specificity. Each page sets its body
  class with `useHead({ bodyAttrs })`.
- **Whitespace** is preserved in templates (`vue.compilerOptions.whitespace`), because
  the hand-set HTML relies on spaces between inline elements.
- **Theme** uses the same `fm.theme` localStorage key; a tiny head script applies it
  before first paint.
- **Homepage** chapters register their own drawing with one shared rAF loop
  (`useScrollLoop`), and the engine is mounted after them and destroyed on leave
  (`useScrollCraft`).
- **Links inside content strings** (`v-html`) are routed client-side by
  `plugins/internal-links.client.ts`.

## Licence

The code is released under the [MIT License](LICENSE).

The licence does not cover the personal content, which is © Hasan Ahmed, all rights reserved. Please do not
reuse it without permission:

- the photos in `public/images/`, and the portrait in `public/og/home.png`
- the CV, `public/Hasan_Ahmed_CV.pdf`
- the written content of the site: the text in `app/data/`, `app/pages/` and `app/components/`

If you build on this code, replace these with your own.
