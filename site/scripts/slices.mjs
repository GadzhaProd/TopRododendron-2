// Page as a stack of screen-sized slices (for reading a long page in parts).
// Usage: node scripts/slices.mjs <url> <outDir> <width> [sliceHeight=1000] [scale=0.5]
import { launch } from './browser.mjs';
import fs from 'node:fs';
import path from 'node:path';
const [url, outDir, w, h = '1000', s = '0.5'] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const browser = await launch();
const width = Number(w), sliceH = Number(h);
const page = await browser.newPage({ viewport: { width, height: sliceH }, deviceScaleFactor: Number(s), reducedMotion: 'reduce' });
await page.goto(url, { waitUntil: 'load' });
await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
await page.evaluate(() => document.fonts.ready);
await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } window.scrollTo(0, 0); });
await page.waitForTimeout(300);
const total = await page.evaluate(() => document.documentElement.scrollHeight);
let i = 0;
for (let y = 0; y < total; y += sliceH, i++) {
  const file = path.join(outDir, `${width}-${String(i).padStart(2, '0')}.png`);
  await page.screenshot({ path: file, fullPage: true, clip: { x: 0, y, width, height: Math.min(sliceH, total - y) } });
}
console.log(`${i} slices, page height ${total}`);
await browser.close();
