# Brand assets

Logo files for use outside the website (e-mail signatures, documents, print, social, etc.).
These are **not** part of the deployed site — they live here for download/reference.

## Files in `logo/`

**Wordmark** (transparent PNG, heights 64 / 128 / 256 / 512 / 1024 px):
- `csshardwood-wordmark-color-*.png` — green "Css" + dark "Hardwood". Use on **light**
  backgrounds.
- `csshardwood-wordmark-light-*.png` — green "Css" + white "Hardwood". Use on **dark**
  backgrounds.

**Mark** (square icon, the stacked-planks symbol, 32–1024 px):
- `csshardwood-mark-*.png` — for app icons, avatars, favicons.

Pick the smallest size that's still larger than where you'll place it (the 1024 versions are
for print / high-DPI).

## Regenerate
Run `npm run logo` (renders the live wordmark font + the favicon to PNG via Playwright).
Source vector files: `public/logo/wordmark.svg` (wordmark) and `public/favicon.svg` (mark).
