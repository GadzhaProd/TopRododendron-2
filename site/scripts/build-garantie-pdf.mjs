// Builds public/aangroeigarantie.pdf, the guarantee conditions as one A4 page behind "Alle voorwaarden als pdf" on /garantie.
// The text is the document on the page itself (the parts marked data-pdf in components/garantie/Doc.tsx), read from the
// running site, so the page and the file never say different things; the fonts are the site's own (app/fonts), embedded.
// The look: the sheet of the page on paper: the wordmark, the title in Newsreader, the subtitle closed by the double rule,
// the articles with "Artikel n" in the margin, the issuer at the foot. One A4 page (the script stops if the text no longer
// fits). Links stay links in the file. Port of tools/build_garantie_pdf.cjs of the mockup.
//
// Usage (the site must be running, e.g. `npm run build && npm start`; Chromium does not start inside the
// macOS sandbox of the agent shell):
//   node scripts/build-garantie-pdf.mjs [--site http://localhost:3000] [--out public/aangroeigarantie.pdf]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf('--' + k);
  return i >= 0 ? args[i + 1] : d;
};
const siteUrl = opt('site', 'http://localhost:3000').replace(/\/$/, '');
const out = path.resolve(root, opt('out', 'public/aangroeigarantie.pdf'));

// the address the links of the file lead to: the site's own (content/meta.ts)
const production = /url:\s*'([^']+)'/.exec(fs.readFileSync(path.join(root, 'content/meta.ts'), 'utf8'))?.[1];
if (!production) throw new Error('no site url in content/meta.ts');
const host = new URL(production).host.replace(/^www\./, '');

const font = file => fs.readFileSync(path.join(root, 'app/fonts', file)).toString('base64');
const logo = fs.readFileSync(path.join(root, 'public/img/logo/top-rhododendrons-web.svg'), 'utf8').replace('<svg ', '<svg class="logo" ');

/** 1. the document as the page has it */
async function readDoc(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${siteUrl}/garantie/`, { waitUntil: 'load' });
  const doc = await page.evaluate(() => {
    const root = document.querySelector('[data-pdf="doc"]');
    if (!root) throw new Error('no document ([data-pdf="doc"]) on /garantie');
    // the markup of a part without the page's own classes; the no-break words keep a marker
    const clean = el =>
      el.innerHTML.replace(/ class="([^"]*)"/g, (_m, c) => (/\bnowrap\b/.test(c) ? ' class="nb"' : '')).replace(/ (target|rel)="[^"]*"/g, '');
    const one = sel => root.querySelector(`[data-pdf="${sel}"]`);
    return {
      title: one('title').textContent,
      sub: one('sub').textContent,
      arts: [...root.querySelectorAll('[data-pdf="art"]')].map(a => ({
        an: a.querySelector('[data-pdf="an"]').textContent,
        at: a.querySelector('[data-pdf="at"]').textContent,
        ab: clean(a.querySelector('[data-pdf="ab"]')),
      })),
      foot: one('foot').textContent,
      text: root.innerText,
    };
  });
  await page.close();
  return doc;
}

const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** links to the site's own pages become addresses on the real site */
const absolute = html => html.replace(/href="([^"]+)"/g, (_m, h) => `href="${new URL(h, production).href}"`);

const CSS = `
@font-face{font-family:Newsreader;font-weight:500;src:url(data:font/woff2;base64,${font('newsreader-500-latin.woff2')}) format("woff2")}
@font-face{font-family:"Nunito Sans";font-weight:300 800;src:url(data:font/woff2;base64,${font('nunito-sans-latin.woff2')}) format("woff2")}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{display:flex;flex-direction:column;width:210mm;height:297mm;overflow:hidden;padding:12mm 17mm 12mm;background:#fbfaf8;color:#45443f;
  font:400 8.8pt/1.52 "Nunito Sans",system-ui,sans-serif;font-feature-settings:"kern";text-rendering:optimizeLegibility}
a{color:inherit;text-decoration:underline;text-decoration-thickness:.5pt;text-underline-offset:1.6pt;text-decoration-color:rgba(20,20,19,.35)}
.nb{white-space:nowrap}
.top{display:flex;align-items:center;justify-content:space-between;padding-bottom:4.2mm}
.brand{display:flex;align-items:center}
.brand .logo{display:block;width:auto;height:11.5mm}
.site{font-size:8pt;color:#5f5e58;text-decoration:none}
.doc{flex:1;display:flex;flex-direction:column}
.dtop{padding-bottom:5mm;border-bottom:3px double rgba(63,74,55,.45)}
.dtop h1{font:500 25pt/1.05 Newsreader,Georgia,serif;font-optical-sizing:auto;letter-spacing:-.016em;color:#141413}
.dsub{margin-top:2mm;font-size:10.4pt;line-height:1.45;color:#45443f}
.art{display:grid;grid-template-columns:19mm minmax(0,1fr);column-gap:5mm;padding:2.15mm 0;border-bottom:.6pt solid rgba(63,74,55,.18);break-inside:avoid}
.art h2{display:contents;font-weight:inherit;font-size:inherit}
.an,.at{align-self:baseline}
.an{grid-column:1;grid-row:1;font-size:8pt;line-height:1.5;font-weight:500;color:#3f4a37}
.at{grid-column:2;grid-row:1;font:500 11.6pt/1.2 Newsreader,Georgia,serif;font-optical-sizing:auto;letter-spacing:-.014em;color:#141413}
.ab{grid-column:2;grid-row:2;margin-top:.8mm}
.ab p,.ab li{text-wrap:pretty}
.ab ol{margin-top:1.2mm;list-style:none;counter-reset:abc}
.ab li{position:relative;padding-left:5.4mm;counter-increment:abc}
.ab li + li{margin-top:.2mm}
.ab li::before{content:counter(abc,lower-alpha) ".";position:absolute;left:0;color:#3f4a37;font-weight:650}
.dfoot{margin-top:auto;padding-top:4mm}
.dfoot p{font-size:7.6pt;line-height:1.6;color:#5f5e58}
`;

function html(doc) {
  const arts = doc.arts
    .map(
      a =>
        `<section class="art"><h2><span class="an">${esc(a.an)}</span><span class="at">${esc(a.at)}</span></h2><div class="ab">${absolute(a.ab)}</div></section>`,
    )
    .join('');
  return (
    `<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>${esc(doc.title.replace(/\.$/, ''))} · Top Rhododendrons</title><style>${CSS}</style></head><body>` +
    `<header class="top"><span class="brand">${logo}</span><a class="site" href="https://${host}">${host}</a></header>` +
    `<article class="doc"><header class="dtop"><h1>${esc(doc.title)}</h1><p class="dsub">${esc(doc.sub)}</p></header>${arts}` +
    `<footer class="dfoot"><p>${esc(doc.foot)}</p></footer></article></body></html>`
  );
}

const browser = await launch();
try {
  const doc = await readDoc(browser);
  const page = await browser.newPage();
  await page.setContent(html(doc), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => ['400 10px "Nunito Sans"', '650 10px "Nunito Sans"', '500 10px Newsreader'].every(f => document.fonts.check(f)));
  if (!fonts) throw new Error('the site fonts did not load');
  // the same words as the page: the file's text equals the document's text
  const norm = t => t.replace(/\s+/g, ' ').trim();
  const printed = norm(await page.evaluate(() => document.querySelector('.doc').innerText));
  const shown = norm(doc.text);
  if (printed !== shown) throw new Error(`the pdf text differs from the page:\n${printed}\n---\n${shown}`);
  // the issuer's line is pushed to the foot and not squeezed: the last article ends above it, and that line stays inside
  // the page's bottom margin
  const fit = await page.evaluate(() => {
    const d = document.querySelector('.doc');
    const f = d.querySelector('.dfoot');
    const last = f.previousElementSibling;
    const bottom = document.body.clientHeight - parseFloat(getComputedStyle(document.body).paddingBottom);
    return last.getBoundingClientRect().bottom + 4 <= f.getBoundingClientRect().top + 1 && f.getBoundingClientRect().bottom <= bottom + 1;
  });
  if (!fit) throw new Error('the conditions do not fit on one A4 page');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log(out, fs.statSync(out).size, 'bytes');
} finally {
  await browser.close();
}
