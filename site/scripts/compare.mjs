// Mockup vs site, block by block: element screenshots of the same block in both, side by side, with a pixel-difference
// figure and the two heights. The review tool of the port (MIGRATION.md).
//
// Usage:
//   node scripts/compare.mjs --mock <page> --site <url> [--widths 360,390,768,1024,1440] [--sel "header,#hero,footer"]
//                            [--out .review/<name>] [--full] [--scale 0.5] [--state pill]
//   --mock   a mockup page name (index, assortiment, soort-nova-zembla, …) or a file:// / http URL
//   --site   the site URL (e.g. http://localhost:3000/assortiment)
//   --sel    comma-separated selectors present in BOTH pages, or pairs "mockup selector => site selector" when the
//            block is named differently (e.g. ".pa-head => #kop"); default: header, footer and every element with an
//            id that is a direct child of <main> (or of main > div) in both
//   --full   also compare the whole page (scaled)
//   --state  menu | cart | cartfull: open the phone menu or the cart (with two lines) first; use --sel viewport
// Output: <out>/<width>/<name>-pair.png (mockup left, site right) and a summary table on stdout.
// Read the pairs where "diff" is high or the heights differ; small anti-aliasing differences are normal.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './browser.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const MOCK = path.resolve(here, '../../mockup-v3/block-mockups/waarom-kweker');
const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf('--' + k);
  return i >= 0 ? args[i + 1] : d;
};
const has = k => args.includes('--' + k);
const mockArg = opt('mock');
const siteUrl = opt('site');
if (!mockArg || !siteUrl) {
  console.error('usage: compare.mjs --mock <page> --site <url> [--widths ..] [--sel ..] [--out ..] [--full]');
  process.exit(1);
}
const mockUrl = /^(https?|file):/.test(mockArg) ? mockArg : 'file://' + path.join(MOCK, mockArg.replace(/\.html$/, '') + '.html');
const widths = opt('widths', '360,390,768,1024,1440').split(',').map(Number);
const out = path.resolve(opt('out', path.join('.review', mockArg.replace(/[^\w-]+/g, '_'))));
const scale = Number(opt('scale', '0.5'));
const selArg = opt('sel');
const state = opt('state'); // menu | cart (empty) | cartfull (Nova Zembla 60–80 × 3 and 2 bags)

async function setState(page, isMock) {
  if (!state) return;
  if (state === 'cartfull') {
    if (isMock) await page.evaluate(() => { window.tbCartAdd({ name: 'Nova Zembla', size: '60–80 cm', qty: 3, price: 31.5 }); window.tbCartAdd({ bags: 2, bagPrice: 16.5 }); });
    else {
      await page.evaluate(() => localStorage.setItem('tr-cart-v1', JSON.stringify({ lines: [{ slug: 'nova-zembla', sizeId: '60-80', qty: 3 }], bags: 2 })));
      await page.reload({ waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
    }
  }
  const wide = page.viewportSize().width >= 1100;
  if (state === 'menu') await page.click('header button[aria-controls="mobile-menu"]');
  if (state === 'cart' || state === 'cartfull') {
    if (wide) await page.click('header button[aria-controls="winkelwagen"], header .hc-cart');
    else {
      await page.click('header button[aria-controls="mobile-menu"]');
      await page.waitForTimeout(450);
      await page.click('#mobile-menu button:has-text("Winkelwagen")');
    }
  }
  await page.waitForTimeout(700);
}

async function prep(page, url, width) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  // load lazy images, then back to the top
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(500);
}

async function ids(page) {
  return page.evaluate(() => {
    const main = document.querySelector('main');
    if (!main) return [];
    const els = [...main.children, ...[...main.children].flatMap(c => (c.id ? [] : [...c.children]))];
    return els.filter(e => e.id).map(e => '#' + e.id);
  });
}

async function shot(page, sel) {
  if (sel === 'viewport') {
    const buf = await page.screenshot({ animations: 'disabled' });
    const v = page.viewportSize();
    return { buf, w: v.width, h: v.height };
  }
  const loc = page.locator(sel).first();
  if (!(await loc.count())) return null;
  const box = await loc.boundingBox();
  if (!box || box.width < 2 || box.height < 2) return null;
  // the fixed header is photographed where it stands at the top; for every other block the fixed and sticky layers
  // (header, skip link, cart bar) are hidden so they do not lie over the block
  const isHeader = /^header\b/.test(sel);
  if (isHeader) await page.evaluate(() => window.scrollTo(0, 0));
  await page.evaluate(hide => {
    let st = document.getElementById('__cmp');
    if (!st) { st = document.createElement('style'); st.id = '__cmp'; document.head.appendChild(st); }
    st.textContent = hide ? 'header,header *,.skip,.skip-link,[data-sticky],[data-sticky] *{visibility:hidden!important}' : '';
  }, !isHeader);
  await loc.scrollIntoViewIfNeeded().catch(() => {});
  await loc.evaluate(async el => {
    const imgs = [...el.querySelectorAll('img')];
    imgs.forEach(i => { i.loading = 'eager'; });
    await Promise.all(imgs.map(i => (i.complete ? null : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); }))));
  });
  await page.waitForTimeout(150);
  const buf = await loc.screenshot({ animations: 'disabled', timeout: 15000 }).catch(() => null);
  return buf ? { buf, w: Math.round(box.width), h: Math.round(box.height) } : null;
}

// compose and diff in a browser canvas (no image library needed)
async function pairAndDiff(page, a, b, file) {
  const res = await page.evaluate(
    async ({ a, b, scale }) => {
      const load = src =>
        new Promise((ok, no) => {
          const i = new Image();
          i.onload = () => ok(i);
          i.onerror = no;
          i.src = src;
        });
      const ia = a ? await load('data:image/png;base64,' + a) : null;
      const ib = b ? await load('data:image/png;base64,' + b) : null;
      const W = Math.max(ia?.width || 0, ib?.width || 0);
      const H = Math.max(ia?.height || 0, ib?.height || 0);
      let diff = null;
      if (ia && ib) {
        const c = new OffscreenCanvas(W, H);
        const x = c.getContext('2d');
        x.fillStyle = '#fff';
        x.fillRect(0, 0, W, H);
        x.drawImage(ia, 0, 0);
        const da = x.getImageData(0, 0, W, H).data;
        x.fillRect(0, 0, W, H);
        x.drawImage(ib, 0, 0);
        const db = x.getImageData(0, 0, W, H).data;
        let n = 0;
        for (let i = 0; i < da.length; i += 4) {
          if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 60) n++;
        }
        diff = (100 * n) / (W * H);
      }
      const gap = 24;
      const cw = Math.round((W * 2 + gap) * scale);
      const ch = Math.round(H * scale) + 28;
      const c2 = new OffscreenCanvas(cw, ch);
      const y = c2.getContext('2d');
      y.fillStyle = '#ff00aa';
      y.fillRect(0, 0, cw, ch);
      y.font = '14px sans-serif';
      y.fillStyle = '#fff';
      y.fillText('MOCKUP', 6, 18);
      y.fillText('SITE', Math.round((W + gap) * scale) + 6, 18);
      if (ia) y.drawImage(ia, 0, 28, ia.width * scale, ia.height * scale);
      if (ib) y.drawImage(ib, Math.round((W + gap) * scale), 28, ib.width * scale, ib.height * scale);
      const blob = await c2.convertToBlob({ type: 'image/png' });
      const buf = new Uint8Array(await blob.arrayBuffer());
      let s = '';
      for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
      return { png: btoa(s), diff };
    },
    { a: a?.buf.toString('base64') ?? null, b: b?.buf.toString('base64') ?? null, scale },
  );
  fs.writeFileSync(file, Buffer.from(res.png, 'base64'));
  return res.diff;
}

const browser = await launch();
const ctx = await browser.newContext({ deviceScaleFactor: 1, reducedMotion: 'reduce' });
const pm = await ctx.newPage();
const ps = await ctx.newPage();
const canvas = await ctx.newPage();
await canvas.goto('about:blank');
const rows = [];
for (const width of widths) {
  const dir = path.join(out, String(width));
  fs.mkdirSync(dir, { recursive: true });
  await prep(pm, mockUrl, width);
  await prep(ps, siteUrl, width);
  await setState(pm, true);
  await setState(ps, false);
  let sels = selArg ? selArg.split(',').map(s => s.trim()).filter(Boolean) : null;
  if (!sels) {
    const [a, b] = [await ids(pm), await ids(ps)];
    sels = ['header', ...a.filter(x => b.includes(x)), 'footer'];
    const onlyMock = a.filter(x => !b.includes(x));
    if (onlyMock.length) console.log(`[${width}] ids only in the mockup: ${onlyMock.join(' ')}`);
  }
  for (const pair of sels) {
    // "mockup selector => site selector" when the two pages name the block differently
    const [ma, sb] = pair.includes('=>') ? pair.split('=>').map(x => x.trim()) : [pair, pair];
    const sel = pair.includes('=>') ? ma : pair;
    const a = await shot(pm, ma);
    const b = await shot(ps, sb);
    const name = sel.replace(/[^\w-]+/g, '_').replace(/^_+/, '') || 'block';
    const diff = await pairAndDiff(canvas, a, b, path.join(dir, `${name}-pair.png`));
    rows.push({ width, sel, mock: a ? `${a.w}x${a.h}` : '—', site: b ? `${b.w}x${b.h}` : '—', diff: diff == null ? '—' : diff.toFixed(1) + '%' });
  }
  if (has('full')) {
    const a = { buf: await pm.screenshot({ fullPage: true }), w: 0, h: 0 };
    const b = { buf: await ps.screenshot({ fullPage: true }), w: 0, h: 0 };
    const hs = await Promise.all([pm, ps].map(p => p.evaluate(() => document.documentElement.scrollHeight)));
    const diff = await pairAndDiff(canvas, a, b, path.join(dir, `page-pair.png`));
    rows.push({ width, sel: '(page)', mock: `${width}x${hs[0]}`, site: `${width}x${hs[1]}`, diff: diff.toFixed(1) + '%' });
  }
}
await browser.close();
const pad = (s, n) => String(s).padEnd(n);
console.log(pad('width', 7) + pad('block', 34) + pad('mockup', 13) + pad('site', 13) + 'diff');
for (const r of rows) console.log(pad(r.width, 7) + pad(r.sel, 34) + pad(r.mock, 13) + pad(r.site, 13) + r.diff);
console.log(`\npairs in ${out}/<width>/`);
