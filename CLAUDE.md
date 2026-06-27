# CSS Hardwood — project guide

Static marketing site for **CSS Hardwood ApS**, the one-man hardwood business of
**Peter Svinding** — a B2B supplier of hardwood (eg, bøg, ask, sipo m.fl.) to the Danish
furniture industry. Replaces an old Blazor WASM site that had broken SEO.

Production: https://csshardwood.dk · Images CDN: https://static.csshardwood.dk

## Stack
- **Astro** (static output) + **TypeScript** (strict). No React/Vue — plain `.astro`.
- **Tailwind CSS v4** via the Vite plugin (`@tailwindcss/vite`). Global stylesheet:
  `src/styles/global.css` (`@import "tailwindcss";` + design tokens in `@theme`).
- **@astrojs/sitemap** for `sitemap.xml`.
- Product data: **content collection** in `src/content/products/` (one file per
  category), schema in `src/content.config.ts`.

## Commands
- `npm run dev` — dev server (use `astro dev --background` per harness; manage with
  `astro dev stop|status|logs`).
- `npm run build` — static build to `dist/`.
- `npm run preview` — serve the built `dist/`.

## Standing rules (IMPORTANT — these are product decisions, not style preferences)
1. **First-person singular Danish voice.** It is a solo company. Write "jeg / min / mig",
   never "vi / vores / os". The legal entity name "CSS Hardwood ApS" stays as-is in
   footer, policies and JSON-LD.
2. **No Holz Braun.** The Holz Braun partnership ended. Never mention Holz Braun, link
   holz-braun.com, or reference the Bremerhaven stock — Peter sources independently now.
   **Amerikansk valnød** (emner, planker, kantskårede planker) and **amerikansk eg**
   (kantskårede planker) *are* sold and may be featured — just never tied to Holz Braun.
3. **SEO is the whole point.** Every page must have a unique `<title>`, meta description,
   `<link rel="canonical">`, Open Graph tags, and appropriate JSON-LD. `<html lang="da">`.
   Keep real content in the static HTML (never hide it behind client JS).
4. **Contact:** `Peter@Svinding.dk` only. CVR 39637510, phone +45 20481527.
5. **Images** live on `static.csshardwood.dk`. Reference by full CDN URL; always set
   `width`/`height` + `alt`; lazy-load below the fold.

## Skrivestil / writing voice (see `docs/writing-style.md` for the full guide)
The copy must read like **Peter** wrote it — not an agency or an AI. He runs a successful
20+ year hardwood business on trust and word-of-mouth, so the site is calm and informative,
**not a sales funnel**. Key rules:
- Warm, personal, quietly confident; helpful but never pushy or desperate.
- Danish *klarsprog*: plain words, active voice, short sentences, concrete specifics.
- **No AI/marketing tells:** no em-dash sprinkling, no buzzwords ("den rette løsning",
  "skræddersyet", "i en verden hvor…"), no hollow superlatives, no pressuring CTAs.

## Code & docs indexing (jcodemunch / jdocmunch)
Both indexes already exist for this repo under the id **`local/csshardwood-astro`**.
- **Always use local indexing** — never index this repo from GitHub. jcodemunch:
  `index_folder` with `identity_mode: "local"`; jdocmunch: `index_local`.
- **Navigate code with jcodemunch** (symbols, references, outlines) instead of
  Read/Grep/Glob/Bash — `Read` only the file you're about to edit.
- **Navigate docs/markdown with jdocmunch** (`search_sections`, `get_section`) instead
  of reading whole `.md` files — `Read` only when editing, after finding the section.
- **After editing files, refresh the affected index** so navigation stays accurate:
  - changed `.ts`/`.js`/`.json`/`.astro` (code/data) → jcodemunch `index_file` (single
    file) or incremental `index_folder` (bulk).
  - changed `.md`/`.txt` (e.g. this file, `docs/*`) → jdocmunch incremental `index_local`.

## Routes (Danish slugs)
`/` · `/om` · `/produkt/[slug]` · `/politik/persondata`

## Reference
The old Blazor source (content, data, image paths) lives in the sibling folder
`../CssHardwoodStatic` — read-only reference, do not modify.

## Deployment
GitHub Actions on push to `master`: build → `aws s3 sync dist/` → CloudFront invalidation.
Same S3 bucket + CloudFront distribution as the old site.
