// Computed styles of a block in a page (the mockup or the site), as a compact tree: for each element, its box and the
// properties that differ from the browser default (inherited text properties only where they change).
// Usage: node scripts/mock-styles.mjs <url-or-mockup-page> <selector> [width=1440] [maxDepth=8] [--state=pill|menu|cart]
//   A bare page name (index, soort-nova-zembla, ...) means the approved mockup page.
// Example: node scripts/mock-styles.mjs index 'footer' 390
import { launch } from './browser.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const MOCK = path.resolve(here, '../../mockup-v3/block-mockups/waarom-kweker');
const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const [target, selector, w = '1440', depth = '8'] = args.filter(a => !a.startsWith('--'));
const url = /^(https?|file):/.test(target) ? target : 'file://' + path.join(MOCK, target.replace(/\.html$/, '') + '.html');

const PROPS = ['display', 'position', 'top', 'right', 'bottom', 'left', 'z-index', 'width', 'height', 'min-width', 'min-height',
  'max-width', 'max-height', 'margin', 'padding', 'gap', 'row-gap', 'column-gap', 'grid-template-columns', 'grid-template-rows',
  'grid-column', 'grid-row', 'grid-area', 'flex-direction', 'flex-wrap', 'flex', 'align-items', 'align-self', 'justify-content',
  'justify-self', 'order', 'font-family', 'font-size', 'font-weight', 'font-style', 'font-variation-settings',
  'font-feature-settings', 'font-variant-numeric', 'line-height', 'letter-spacing', 'text-transform', 'text-align',
  'text-wrap', 'white-space', 'color', 'background-color', 'background-image', 'background-size', 'background-position',
  'border-top', 'border-right', 'border-bottom', 'border-left', 'border-radius', 'box-shadow', 'outline', 'outline-offset',
  'opacity', 'transform', 'filter', 'backdrop-filter', 'text-decoration-line', 'text-decoration-color',
  'text-decoration-thickness', 'text-underline-offset', 'text-shadow', 'overflow', 'object-fit', 'object-position',
  'aspect-ratio', 'mix-blend-mode', 'transition', 'cursor', 'list-style-type', 'visibility'];
const INHERITED = new Set(['font-family', 'font-size', 'font-weight', 'font-style', 'font-variation-settings', 'font-feature-settings',
  'font-variant-numeric', 'line-height', 'letter-spacing', 'text-transform', 'text-align', 'text-wrap', 'white-space', 'color',
  'cursor', 'list-style-type', 'visibility', 'text-shadow']);

const browser = await launch();
const page = await browser.newPage({ viewport: { width: Number(w), height: 900 }, reducedMotion: 'reduce' });
await page.goto(url, { waitUntil: 'load' });
await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
await page.evaluate(() => document.fonts.ready);
if (flags.state === 'pill') { await page.evaluate(() => window.scrollTo(0, 1600)); await page.waitForTimeout(600); }
if (flags.state === 'menu') { await page.click('button[aria-controls="mobile-menu"]'); await page.waitForTimeout(500); }
if (flags.state === 'cartfull') {
  await page.evaluate(() => { window.tbCartAdd && (tbCartAdd({ name: 'Nova Zembla', size: '60–80 cm', qty: 3, price: 31.5 }), tbCartAdd({ bags: 2, bagPrice: 16.5 })); });
  await page.click('header [data-cart], #mobile-menu [data-cart]', { force: true }).catch(() => page.evaluate(() => document.querySelector('[data-cart]').click()));
  await page.waitForTimeout(600);
}
if (flags.state === 'cart') { await page.click('[data-cart]'); await page.waitForTimeout(500); }
const out = await page.evaluate(({ selector, maxDepth, PROPS, INH }) => {
  const INHERITED = new Set(INH);
  const root = document.querySelector(selector);
  if (!root) return 'NOT FOUND: ' + selector;
  const ref = document.createElement('div'); document.body.appendChild(ref);
  const defaults = {};
  const lines = [];
  const defFor = tag => {
    if (defaults[tag]) return defaults[tag];
    const el = document.createElement(tag); ref.appendChild(el);
    const cs = getComputedStyle(el); const d = {};
    for (const p of PROPS) d[p] = cs.getPropertyValue(p);
    el.remove(); return (defaults[tag] = d);
  };
  const walk = (el, d, parentCS) => {
    if (d > maxDepth || lines.length > 400) return;
    const cs = getComputedStyle(el); const def = defFor(el.tagName.toLowerCase());
    const r = el.getBoundingClientRect();
    const diffs = [];
    for (const p of PROPS) {
      const v = cs.getPropertyValue(p);
      if (['width', 'height'].includes(p)) continue;
      if (INHERITED.has(p)) { if (parentCS && parentCS.getPropertyValue(p) === v) continue; if (!parentCS && v === def[p]) continue; }
      else if (v === def[p]) continue;
      if (p === 'transition' && (/^all 0s/.test(v) || /1e-05s/.test(v) || v === 'none')) continue;
      if (p === 'outline' && / none /.test(v)) continue;
      if (p === 'text-decoration-color' && v === cs.color) continue;
      if (p.startsWith('border-') && p !== 'border-radius' && /^0px/.test(v)) continue;
      if (['top', 'right', 'bottom', 'left'].includes(p) && cs.position === 'static') continue;
      if (['min-width', 'min-height'].includes(p) && v === 'auto') continue;
      diffs.push(`${p}:${v.length > 220 ? v.slice(0, 220) + '…' : v}`);
    }
    // one border line when all four sides match
    const b = diffs.filter(x => /^border-(top|right|bottom|left):/.test(x));
    if (b.length === 4 && new Set(b.map(x => x.split(':').slice(1).join(':'))).size === 1) {
      const v = b[0].split(':').slice(1).join(':');
      for (const x of b) diffs.splice(diffs.indexOf(x), 1);
      diffs.push('border:' + v);
    }
    const name = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList.length ? '.' + [...el.classList].slice(0, 4).join('.') : '');
    const text = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').slice(0, 60);
    const hidden = cs.display === 'none';
    lines.push(`${'  '.repeat(d)}${name} [${Math.round(r.x)},${Math.round(r.y + scrollY)} ${Math.round(r.width)}x${Math.round(r.height)}]${text ? ' "' + text + '"' : ''}${hidden ? ' (display:none)' : ''}`);
    if (diffs.length) lines.push(`${'  '.repeat(d)}  { ${diffs.join('; ')} }`);
    if (hidden || el.tagName === 'svg') return;
    for (const c of el.children) walk(c, d + 1, cs);
  };
  walk(root, 0, root.parentElement ? getComputedStyle(root.parentElement) : null);
  ref.remove();
  return lines.join('\n');
}, { selector, maxDepth: Number(depth), PROPS, INH: [...INHERITED] });
console.log(out);
await browser.close();
