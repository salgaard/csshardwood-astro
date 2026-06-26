# Brand assets

Logo files for use outside the website (e-mail signatures, documents, print, social, etc.).
These are **not** part of the deployed site. The PNGs are hosted on the CDN at
`https://static.csshardwood.dk/new-logos/` — the local copies were removed to save space.

## Files on the CDN (`https://static.csshardwood.dk/new-logos/`)

**Wordmark** (transparent PNG, heights 64 / 128 / 256 / 512 / 1024 / 2048 px):
- `csshardwood-wordmark-color-*.png` — green "Css" + dark "Hardwood". Use on **light**
  backgrounds.
- `csshardwood-wordmark-light-*.png` — green "Css" + white "Hardwood". Use on **dark**
  backgrounds.

**Mark** (square icon, the stacked-planks symbol, 32–2048 px):
- `csshardwood-mark-*.png` — for app icons, avatars, favicons.

Pick the smallest size that's still larger than where you'll place it (the 1024/2048
versions are for print / high-DPI).

## Regenerate
Run `npm run logo` (renders the live wordmark font + the favicon to PNG via Playwright,
output → `brand/logo/`). Source vector files: `public/logo/wordmark.svg` (wordmark) and
`public/favicon.svg` (mark). After regenerating, re-upload to the CDN and delete the local
`brand/logo/` folder again.
