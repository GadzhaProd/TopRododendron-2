// Accessibility and layout audit of one site page at the review widths:
//   1. horizontal scroll and elements that stick out past the right edge
//   2. axe-core (WCAG 2.0/2.1/2.2 A and AA), including colour contrast; text on photos is reported by axe as
//      "incomplete" (needs review): those are listed so you can check them on the screenshot
//   3. focus: every focusable element is tabbed to and must show a visible ring (outline or box-shadow change)
//   4. interactive targets smaller than 24 × 24 px (WCAG 2.2 AA 2.5.8), and below 44 px for buttons and form controls
//      the design asks for (DESIGN.md, Layout · Targets)
// Usage: node scripts/audit-page.mjs <url> [widths=360,390,768,1024,1440] [--no-focus]
// Exit code 1 when a hard failure is found (scroll, axe violation, missing focus ring).

import fs from 'node:fs';
import { createRequire } from 'node:module';
import { launch } from './browser.mjs';

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const [url, w = '360,390,768,1024,1440', ...flags] = process.argv.slice(2);
if (!url) {
  console.error('usage: audit-page.mjs <url> [widths] [--no-focus]');
  process.exit(1);
}
const doFocus = !flags.includes('--no-focus');
let failed = false;

const browser = await launch();
for (const width of w.split(',').map(Number)) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // console errors, except "Failed to load resource" (reported below with its URL)
  page.on('console', m => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errors.push(m.text()));
  // failed requests; link prefetches (?_rsc=) of pages not ported yet are ignored
  page.on('response', r => r.status() >= 400 && !/[?&]_rsc=/.test(r.url()) && errors.push(`${r.status()} ${r.url()}`));
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 30));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
  console.log(`\n=== ${width}px  ${url}`);

  // 1. overflow
  const over = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const sw = document.documentElement.scrollWidth;
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.position === 'fixed') continue;
      if (r.right > vw + 1 || r.left < -1) {
        // ignore children of a clipping ancestor
        let p = el.parentElement, clipped = false;
        while (p && p !== document.body) {
          const pc = getComputedStyle(p);
          if (/(hidden|clip|auto|scroll)/.test(pc.overflowX)) { clipped = true; break; }
          p = p.parentElement;
        }
        if (!clipped) out.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''} [${Math.round(r.left)}..${Math.round(r.right)}]`);
      }
    }
    return { vw, sw, out: out.slice(0, 12) };
  });
  if (over.sw > over.vw) { failed = true; console.log(`FAIL horizontal scroll: scrollWidth ${over.sw} > ${over.vw}`); }
  else console.log('ok   no horizontal scroll');
  if (over.out.length) console.log('WARN past the edge (not clipped):\n     ' + over.out.join('\n     '));

  // 2. axe
  await page.addScriptTag({ content: axeSource });
  const axe = await page.evaluate(async () => {
    // eslint-disable-next-line no-undef
    const r = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }, resultTypes: ['violations', 'incomplete'] });
    const fmt = v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 6).map(n => `${n.target.join(' ')}${n.any?.[0]?.message ? ' — ' + n.any[0].message.slice(0, 140) : ''}`), n: v.nodes.length });
    return { violations: r.violations.map(fmt), incomplete: r.incomplete.filter(v => v.id === 'color-contrast').map(fmt) };
  });
  if (axe.violations.length) {
    failed = true;
    for (const v of axe.violations) console.log(`FAIL axe ${v.id} (${v.impact}, ${v.n}): ${v.help}\n     ${v.nodes.join('\n     ')}`);
  } else console.log('ok   axe: no violations');
  for (const v of axe.incomplete) console.log(`CHECK contrast by eye (${v.n}, axe could not decide — text on a photo or gradient):\n     ${v.nodes.join('\n     ')}`);

  // 3. focus ring on every focusable element
  if (doFocus) {
    const noRing = await page.evaluate(() => {
      const sel = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"]),summary';
      const els = [...document.querySelectorAll(sel)].filter(e => e.offsetParent !== null || getComputedStyle(e).position === 'fixed');
      const bad = [];
      for (const el of els.slice(0, 300)) {
        const before = getComputedStyle(el);
        const b = { o: before.outlineStyle + before.outlineWidth, s: before.boxShadow };
        el.focus({ preventScroll: true });
        if (document.activeElement !== el) continue;
        const a = getComputedStyle(el);
        // the ring may be drawn on a sibling face (custom radios) or by :focus-visible on the element
        const face = el.nextElementSibling ? getComputedStyle(el.nextElementSibling) : null;
        const ring = (a.outlineStyle !== 'none' && parseFloat(a.outlineWidth) >= 2) || a.boxShadow !== b.s || (face && face.outlineStyle !== 'none' && parseFloat(face.outlineWidth) >= 2);
        if (!ring) bad.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''} "${(el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40)}"`);
        el.blur();
      }
      return { n: els.length, bad };
    });
    // :focus-visible only matches after keyboard use: press Tab once so the browser is in keyboard mode, then re-check
    if (noRing.bad.length) {
      await page.keyboard.press('Tab');
      const again = await page.evaluate(() => {
        const sel = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"]),summary';
        const els = [...document.querySelectorAll(sel)].filter(e => e.offsetParent !== null);
        const bad = [];
        for (const el of els.slice(0, 300)) {
          el.focus({ preventScroll: true, focusVisible: true });
          if (document.activeElement !== el) continue;
          const a = getComputedStyle(el);
          const face = el.nextElementSibling ? getComputedStyle(el.nextElementSibling) : null;
          const ring = (a.outlineStyle !== 'none' && parseFloat(a.outlineWidth) >= 2) || (face && face.outlineStyle !== 'none' && parseFloat(face.outlineWidth) >= 2) || a.boxShadow.includes('0px 0px 0px 2px');
          if (!ring) bad.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''} "${(el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40)}"`);
        }
        return bad;
      });
      if (again.length) { failed = true; console.log(`FAIL no visible focus ring (${again.length}):\n     ${again.slice(0, 12).join('\n     ')}`); }
      else console.log(`ok   focus ring on all ${noRing.n} focusable elements`);
    } else console.log(`ok   focus ring on all ${noRing.n} focusable elements`);
  }

  // 4. target sizes
  const small = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary')) {
      if (el.offsetParent === null) continue;
      const r = el.getBoundingClientRect();
      if (!r.width) continue;
      const inline = el.tagName === 'A' && getComputedStyle(el).display === 'inline';
      const control = /^(BUTTON|SELECT|TEXTAREA|SUMMARY)$/.test(el.tagName) || (el.tagName === 'INPUT' && !/radio|checkbox/.test(el.type));
      const label = `${el.tagName.toLowerCase()} "${(el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}`;
      if (!inline && (r.width < 24 || r.height < 24)) out.push('below 24: ' + label);
      else if (control && (r.width < 44 || r.height < 44) && !/radio|checkbox/.test(el.type)) out.push('below 44: ' + label);
    }
    return out.slice(0, 15);
  });
  if (small.length) console.log('WARN small targets:\n     ' + small.join('\n     '));
  if (errors.length) { failed = true; console.log('FAIL page errors:\n     ' + [...new Set(errors)].slice(0, 8).join('\n     ')); }
  await page.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
