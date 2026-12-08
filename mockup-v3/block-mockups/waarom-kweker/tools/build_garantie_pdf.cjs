// Mockup tool (not site code): aangroeigarantie.pdf, the guarantee conditions as a real A4 file behind "Alle voorwaarden
// als pdf" on garantie.html (owner, 7 Dec: "сделай настоящий PDF файл, чтобы можно было его скачать"; on the phone the
// page shows no text, those who want it download the file). The text is the document on garantie.html itself (the
// <article class="gt-doc"> that tools/build_garantie4.py writes), so the page and the file never say different things.
// The look: the sheet of the page on paper: the wordmark, the title in Newsreader, the subtitle closed by the double
// rule, eight articles with "Artikel n" in the margin, the issuer at the foot of the page. One A4 page (the script
// stops if the text no longer fits). Links stay links in the file.
// Run after tools/build_garantie4.py. Needs the network for the two Google fonts (embedded in the file).
// Usage: node tools/build_garantie_pdf.cjs [dir]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const D = process.argv[2] || '.';
const OUT = path.join(D, 'aangroeigarantie.pdf');
const page_ = fs.readFileSync(path.join(D, 'garantie.html'), 'utf8');
const m = page_.match(/<article class="gt-doc"[\s\S]*?<\/article>/);
if (!m) throw new Error('no gt-doc in garantie.html');
// the document as it stands on the page; on paper the title is the page's h1 and the articles its h2
const doc = m[0].replace(/<h2 id="h-doc">/, '<h1 id="h-doc">').replace('</h2>', '</h1>')
  .replace(/<h3 /g, '<h2 ').replace(/<\/h3>/g, '</h2>');
const MARK = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="11" fill="#141413"/>'
  + '<path d="M12 13h16M20 13v15" stroke="#fbfaf8" stroke-width="2.6" stroke-linecap="round"/>'
  + '<path d="M20 28c0-6 3.5-9.5 9-9.5 0 6-3.5 9.5-9 9.5Z" fill="#fbfaf8"/></svg>';
const CSS = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{display:flex;flex-direction:column;width:210mm;height:297mm;overflow:hidden;padding:14mm 17mm 12mm;background:#fbfaf8;color:#45443f;
  font:400 8.8pt/1.52 Manrope,system-ui,sans-serif;font-feature-settings:"kern";text-rendering:optimizeLegibility}
a{color:inherit;text-decoration:underline;text-decoration-thickness:.5pt;text-underline-offset:1.6pt;text-decoration-color:rgba(20,20,19,.35)}
.nb{white-space:nowrap}
.top{display:flex;align-items:center;justify-content:space-between;padding-bottom:7mm}
.brand{display:flex;align-items:center;gap:2.6mm;color:#141413;font:600 11pt/1 Manrope,system-ui,sans-serif;letter-spacing:-.02em}
.brand svg{width:7.4mm;height:7.4mm}
.site{font-size:8pt;color:#5f5e58;text-decoration:none}
.gt-doc{flex:1;display:flex;flex-direction:column}
.gt-dtop{padding-bottom:5mm;border-bottom:3px double rgba(63,74,55,.45)}
.gt-dtop h1{font:500 25pt/1.05 Newsreader,Georgia,serif;font-optical-sizing:auto;letter-spacing:-.016em;color:#141413}
.gt-dsub{margin-top:2mm;font-size:10.4pt;line-height:1.45;color:#45443f}
.gt-art{display:grid;grid-template-columns:19mm minmax(0,1fr);column-gap:5mm;padding:2.15mm 0;border-bottom:.6pt solid rgba(63,74,55,.18);break-inside:avoid}
.gt-art h2{display:contents;font-weight:inherit;font-size:inherit}
.gt-an{grid-column:1;grid-row:1;font-size:8pt;line-height:1.82;font-weight:600;color:#3f4a37;font-variant-numeric:tabular-nums}
.gt-at{grid-column:2;grid-row:1;font-size:9.6pt;line-height:1.5;font-weight:600;color:#141413}
.gt-ab{grid-column:2;grid-row:2;margin-top:.8mm}
.gt-ab p,.gt-abc li{text-wrap:pretty}
.gt-abc{margin-top:1.2mm;list-style:none;counter-reset:abc}
.gt-abc li{position:relative;padding-left:5.4mm;counter-increment:abc}
.gt-abc li + li{margin-top:.2mm}
.gt-abc li::before{content:counter(abc,lower-alpha) ".";position:absolute;left:0;color:#3f4a37;font-weight:600}
.gt-dfoot{margin-top:auto;padding-top:4mm}
.gt-dfoot p{font-size:7.6pt;line-height:1.6;color:#5f5e58}
`;
const HTML = '<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>Garantievoorwaarden · Top Rhododendrons</title>'
  + '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
  + '<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600&family=Newsreader:opsz,wght@6..72,500&display=block" rel="stylesheet">'
  + '<style>' + CSS + '</style></head><body>'
  + '<header class="top"><span class="brand">' + MARK + 'Top Rhododendrons</span>'
  + '<a class="site" href="https://toprhododendrons.nl">toprhododendrons.nl</a></header>'
  + doc + '</body></html>';

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(HTML, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const ok = await p.evaluate(() => ['400 10px Manrope', '600 10px Manrope', '500 10px Newsreader'].every(f => document.fonts.check(f)));
  if (!ok) throw new Error('fonts not loaded');
  // the issuer's line is pushed to the foot (margin-top:auto) and not squeezed: the last article ends above it, and that line stays inside the page's bottom margin
  const fit = await p.evaluate(() => { const d = document.querySelector('.gt-doc'), f = d.querySelector('.gt-dfoot'), l = f.previousElementSibling;
    const bottom = document.body.clientHeight - parseFloat(getComputedStyle(document.body).paddingBottom);
    return l.getBoundingClientRect().bottom + 4 <= f.getBoundingClientRect().top + 1 && f.getBoundingClientRect().bottom <= bottom + 1; });
  if (!fit) throw new Error('the conditions do not fit on one A4 page');
  await p.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
  console.log(OUT, fs.statSync(OUT).size);
})();
