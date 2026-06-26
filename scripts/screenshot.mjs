import { chromium } from 'playwright';

const base = 'http://localhost:4321';
const out = process.argv[2] || '.';
const shots = [
  { path: '/', name: 'home-desktop', width: 1280, height: 900, full: true },
  { path: '/', name: 'home-mobile', width: 390, height: 844, full: true },
  { path: '/produkt/komponenter', name: 'product-desktop', width: 1280, height: 900, full: true },
  { path: '/om', name: 'om-desktop', width: 1280, height: 900, full: true },
];

const browser = await chromium.launch();
for (const s of shots) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height } });
  await page.goto(base + s.path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/${s.name}.png`, fullPage: s.full });
  await page.close();
  console.log('shot', s.name);
}
await browser.close();
