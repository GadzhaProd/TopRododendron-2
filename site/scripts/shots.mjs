// Full-page screenshots of one URL at the review widths.
// Usage: node scripts/shots.mjs <url> <outDir> [widths=360,390,768,1024,1440] [--viewport]
// --viewport: only the first screen instead of the full page.
import { launch } from './browser.mjs';
import fs from 'node:fs';
import path from 'node:path';

const [url, outDir, w = '360,390,768,1024,1440', ...rest] = process.argv.slice(2);
if (!url || !outDir) { console.error('usage: shots.mjs <url> <outDir> [widths] [--viewport]'); process.exit(1); }
const full = !rest.includes('--viewport');
fs.mkdirSync(outDir, { recursive: true });
const browser = await launch();
for (const width of w.split(',').map(Number)) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await page.goto(url, { waitUntil: 'load' });
await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  // let lazy images load
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(400);
  const name = path.join(outDir, `${width}.png`);
  await page.screenshot({ path: name, fullPage: full });
  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  console.log(name, 'scrollWidth', sw[0], 'clientWidth', sw[1], sw[0] > sw[1] ? 'HORIZONTAL SCROLL' : 'ok');
  await page.close();
}
await browser.close();
