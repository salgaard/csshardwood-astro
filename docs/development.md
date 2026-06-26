# Development & maintenance guide

Everything you need to run, edit, and deploy **csshardwood.dk**. Written so you can pick it
up again after months away.

---

## 1. What this is

A static marketing site for **CSS Hardwood ApS** (Peter Svinding's one-man hardwood
business), built with **Astro** + **Tailwind CSS v4**. It replaces the old Blazor
WebAssembly site, whose content was invisible to Google. Astro outputs plain static HTML,
so SEO works properly now.

- **Live site:** https://csshardwood.dk
- **Hosting:** AWS S3 (origin) behind CloudFront (CDN/HTTPS).
- **Product images:** served from a separate CDN, `https://static.csshardwood.dk`
  (NOT part of this repo — see §6).

---

## 2. Prerequisites

- **Node.js 22+** (check with `node --version`).
- npm (ships with Node).
- A clone of this repo.

First time after cloning:

```bash
npm install
```

---

## 3. Run & build locally

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with live reload at **http://localhost:4321**. Use this while editing. |
| `npm run build` | Produce the production site into `dist/`. This is exactly what gets deployed. |
| `npm run preview` | Serve the built `dist/` locally to check the real output. |
| `npm run shots` | Take Playwright screenshots (home/product/mobile) — handy for reviewing design changes. Dev server must be running. Pass an output dir: `npm run shots ./tmp`. |

To verify the site is SEO-correct after a build, open files in `dist/` and confirm the
real text is in the HTML (not loaded by JS). `dist/sitemap-index.xml` and
`dist/robots.txt` should also be present.

---

## 4. Project structure

```
src/
  content/products/*.json   ← one file per product category (the catalogue)
  content.config.ts         ← schema (Zod) validating the product files
  pages/
    index.astro             ← home (/)
    om.astro                ← about (/om)
    produkt/[slug].astro    ← generates one page per product file
    politik/*.astro         ← persondata, cookies, handelsbetingelser
  components/               ← Header, Footer, Logo, Seo, ProductGrid, etc.
  layouts/Layout.astro      ← shared <head> (SEO, fonts), header + footer wrapper
  styles/global.css         ← Tailwind import + design tokens (colours, fonts)
public/                     ← static files copied as-is (favicon, robots.txt, logo)
```

### Adding or editing a product
Create/edit a JSON file in `src/content/products/`. **The filename (without `.json`) is
the URL slug** → `boegesveller.json` becomes `/produkt/boegesveller`. Required fields are
defined in `src/content.config.ts`; copy an existing file as a template. Set `image` to a
full `https://static.csshardwood.dk/...` URL, or `null` if there's no photo yet (a
placeholder is shown). `order` controls position in the grid/menu.

### Content rules (don't break these)
- **First-person singular Danish** ("jeg/min"), never "vi/vores" — it's a one-man company.
- **No Holz Braun, no American wood** (partnership ended). Don't reintroduce them.
- Every page needs a unique title + meta description (set in each page's frontmatter).
- See `CLAUDE.md` for the full list.

---

## 5. Deployment

Deployment is automatic via **GitHub Actions** (`.github/workflows/deploy.yml`):

> On every push to `master` → build the site → upload `dist/` to S3 → invalidate
> CloudFront so the new version goes live immediately.

You can also trigger it manually from the GitHub **Actions** tab ("Run workflow").

### One-time GitHub setup
In the GitHub repo: **Settings → Secrets and variables → Actions → Secrets tab**. All four
are stored as **repository secrets**:

| Name | Value |
|---|---|
| `AWS_ACCESS_KEY_ID` | from the IAM user (see §5.1) |
| `AWS_SECRET_ACCESS_KEY` | from the IAM user (see §5.1) |
| `AWS_REGION` | the bucket's region, e.g. `eu-north-1` (find it in the S3 console) |
| `CLOUDFRONT_DISTRIBUTION_ID` | the distribution ID for csshardwood.dk (CloudFront console, e.g. `E1ABCD2EFGHIJ`) |

The S3 bucket name (`csshardwood-static-app`) is hard-coded in the workflow — change it
there if the bucket ever changes.

### 5.1 Creating the AWS access keys
1. AWS console → **IAM → Users → Create user** (e.g. `github-deploy-csshardwood`).
   Do **not** give it console access.
2. Attach an inline policy granting only what deploy needs (least privilege):
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": ["s3:ListBucket"],
         "Resource": "arn:aws:s3:::csshardwood-static-app"
       },
       {
         "Effect": "Allow",
         "Action": ["s3:PutObject", "s3:DeleteObject", "s3:GetObject"],
         "Resource": "arn:aws:s3:::csshardwood-static-app/*"
       },
       {
         "Effect": "Allow",
         "Action": ["cloudfront:CreateInvalidation"],
         "Resource": "*"
       }
     ]
   }
   ```
3. Open the user → **Security credentials → Create access key** → "Application running
   outside AWS". Copy the **Access key ID** and **Secret access key** into the GitHub
   secrets above. The secret is shown only once.

### 5.2 Do I need to rotate the keys?
No — access keys don't expire. They keep working until you delete them, so you won't have
to touch them during normal use. Only rotate if a key is leaked: in IAM create a new key,
update the two GitHub secrets, then delete the old key. (For a fully key-less setup you'd
switch to GitHub OIDC, but that's optional and more involved.)

---

## 6. AWS setup at a glance (so you remember later)

- **S3 bucket `csshardwood-static-app`** — holds the built site (`dist/` contents). This
  is what the deploy uploads to. Safe to overwrite; it's regenerated from this repo.
- **CloudFront distribution** (ID `E2W4J6Y9A9JF7K`, region `eu-north-1`) — sits in front of
  the bucket, provides HTTPS and caches globally. `csshardwood.dk` (DNS) points here. After
  each deploy the workflow runs a CloudFront invalidation (`/*`) so visitors get the new
  version right away.
  - **Viewer-request function** (`csshardwood-index-rewrite`, source in
    `infra/cloudfront-rewrite.js`) does two things: (1) **301-redirects `www.csshardwood.dk`
    → `csshardwood.dk`** so the canonical host wins, and (2) appends `index.html` to directory
    URIs (the S3 origin doesn't resolve `/om` → `/om/index.html` on its own; without it,
    sub-page links break). Both `www` and apex are aliases on this same distribution. To
    change it: edit `infra/cloudfront-rewrite.js`, then `aws cloudfront update-function`
    + `publish-function` (it stays associated, so no re-association needed).
  - **404 handling:** custom error responses map S3 403/404 → `/404.html` with a 404 status
    (replacing the old Blazor SPA-fallback that sent everything to `/index.html`).
- **Separate image CDN `static.csshardwood.dk`** — product photos live here, *not* in this
  repo. The site references them by full URL. If you add product photos, upload them there
  (likely its own S3 bucket/CloudFront) and reference the URL in the product JSON.
- **Old projects** (`CssHardwood`, `CssHardwoodStatic` in `source/repos`) — the previous
  Blazor versions, kept only as reference. Not deployed.

---

## 7. Common tasks

- **Change text/copy:** edit the relevant `src/pages/*.astro` or product JSON, check with
  `npm run dev`, commit, push → it deploys.
- **Add a product photo later:** upload to the image CDN, then set the `image`/`gallery`
  URLs in that product's JSON file.
- **Add a new product:** copy an existing `src/content/products/*.json`, rename it (the new
  slug), fill in the fields.
- **Tweak colours/fonts:** edit the tokens in `src/styles/global.css` (`@theme` block).
- **Review design quickly:** `npm run dev` then `npm run shots`.
