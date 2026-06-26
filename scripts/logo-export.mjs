// Export the CSS Hardwood logo to PNG at several sizes.
// Renders the wordmark in the real brand font (Fraunces) via Chromium so the PNGs match
// the live site exactly, then exports transparent wordmarks (color + light) and the
// square mark. Run: npm run logo  (output -> brand/logo/)
import { chromium } from 'playwright';
import { mkdirSync, readFileSync } from 'node:fs';

const OUT = 'brand/logo';
mkdirSync(OUT, { recursive: true });

const FONT_LINK = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&display=swap" rel="stylesheet">`;

function wordmarkHtml(cssColor, hwColor) {
  return `<!doctype html><html><head><meta charset="utf-8">${FONT_LINK}
  <style>
    html,body{margin:0;background:transparent}
    #wm{display:inline-block;font-family:'Fraunces',serif;font-weight:600;
        letter-spacing:-0.02em;font-size:200px;line-height:1;white-space:nowrap;padding:12px 14px}
    .css{color:${cssColor}}
    .hw{color:${hwColor}}
  </style></head>
  <body><span id="wm"><span class="css">CSS</span><span class="hw"> Hardwood</span></span></body></html>`;
}

const markSvg = readFileSync('public/favicon.svg', 'utf8');
function markHtml(px) {
  return `<!doctype html><html><head><meta charset="utf-8">
  <style>html,body{margin:0;background:transparent}#m{width:${px}px;height:${px}px}</style></head>
  <body><div id="m">${markSvg}</div></body></html>`;
}

const browser = await chromium.launch();

async function exportWordmark(name, cssColor, hwColor, heights) {
  // Measure natural size at scale 1 so we can hit exact target pixel heights.
  const probe = await browser.newPage();
  await probe.setContent(wordmarkHtml(cssColor, hwColor), { waitUntil: 'networkidle' });
  await probe.evaluate(() => document.fonts.ready);
  const box = await probe.locator('#wm').boundingBox();
  const h0 = box.height;
  await probe.close();

  for (const H of heights) {
    const ctx = await browser.newContext({ deviceScaleFactor: H / h0 });
    const page = await ctx.newPage();
    await page.setContent(wordmarkHtml(cssColor, hwColor), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const b = await page.locator('#wm').boundingBox();
    await page.locator('#wm').screenshot({ path: `${OUT}/${name}-${H}.png`, omitBackground: true });
    console.log(`${name}-${H}.png  ~${Math.round(b.width * (H / h0))}x${H}`);
    await ctx.close();
  }
}

async function exportMark(sizes) {
  for (const S of sizes) {
    const page = await browser.newPage();
    await page.setContent(markHtml(S), { waitUntil: 'networkidle' });
    await page.waitForTimeout(50);
    await page.locator('#m').screenshot({ path: `${OUT}/csshardwood-mark-${S}.png`, omitBackground: true });
    console.log(`csshardwood-mark-${S}.png  ${S}x${S}`);
    await page.close();
  }
}

// color: for light backgrounds (green CSS + ink Hardwood)
await exportWordmark('csshardwood-wordmark-color', '#316140', '#2a1c12', [64, 128, 256, 512, 1024, 2048]);
// light: for dark backgrounds (brighter green CSS + white Hardwood)
await exportWordmark('csshardwood-wordmark-light', '#5a9c6e', '#ffffff', [64, 128, 256, 512, 1024, 2048]);
await exportMark([32, 64, 128, 256, 512, 1024, 2048]);

await browser.close();
console.log('done -> ' + OUT);
