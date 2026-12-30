// Guards the port's rules in components and pages (not in styles/tokens.css):
//   - no raw hex colours in CSS or TSX (use the tokens); hex inside a data: URI is allowed
//   - media queries only at the agreed breakpoints, in em in the styles (DESIGN.md, Technical decisions 1, 2 and 13)
//   - font sizes in rem and none below 13 px, no font-weight 600 or 700 (Nunito Sans uses 400, 430, 500, 650)
//   - no hard-coded prices ("€ 19,50") in components or pages: prices come from content/
// Usage: node scripts/check-tokens.mjs  (exit 1 on a violation)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dirs = ['app', 'components', 'lib'];
// in px at the usual text size (1em = 16 px); the `sizes` of a picture stay in px
const MIN = new Set([600, 861, 1100, 1024, 560, 720, 1280, 1600]);
const MAX = new Set([319.84, 339.98, 340, 349.98, 350, 359.98, 360, 374.98, 375, 379.98, 380]);
const files = [];
const walk = d => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (/\.(css|tsx|ts)$/.test(f.name)) files.push(p);
  }
};
for (const d of dirs) if (fs.existsSync(path.join(root, d))) walk(path.join(root, d));

const problems = [];
for (const f of files) {
  const rel = path.relative(root, f);
  const src = fs.readFileSync(f, 'utf8');
  const lines = src.split('\n');
  lines.forEach((line, i) => {
    const at = `${rel}:${i + 1}`;
    const noData = line.replace(/url\((["']?)data:[^)]*\)/g, '').replace(/data:image\/svg\+xml[^"'`]*/g, '');
    const code = noData.replace(/\/\/.*$/, '').replace(/\/\*.*?\*\//g, '');
    if (/#[0-9a-fA-F]{3,8}\b/.test(code) && !/themeColor/.test(code) && !/href=|#main|'#'|"#"|`#/.test(code) && !/^\s*\*/.test(line))
      problems.push(`${at}  raw hex colour: ${line.trim().slice(0, 100)}`);
    for (const m of line.matchAll(/\((min|max)-width:\s*([\d.]+)(px|r?em)\)/g)) {
      const px = Math.round(Number(m[2]) * (m[3] === 'px' ? 1 : 16) * 100) / 100;
      if (!(m[1] === 'min' ? MIN : MAX).has(px)) problems.push(`${at}  breakpoint not in the system: ${m[0]}`);
      else if (f.endsWith('.css') && m[3] === 'px') problems.push(`${at}  breakpoint in px, not in em: ${m[0]}`);
    }
    if (f.endsWith('.css')) {
      const fs_ = line.match(/font-size:\s*(\d*\.?\d+)(px|rem)/);
      if (fs_?.[2] === 'px') problems.push(`${at}  font-size in px, not in rem: ${line.trim()}`);
      if (fs_?.[2] === 'rem' && Number(fs_[1]) * 16 < 13) problems.push(`${at}  font-size below 13 px: ${line.trim()}`);
      const fw = line.match(/font-weight:\s*(600|700|800|bold)\b/);
      if (fw) problems.push(`${at}  font-weight ${fw[1]}: use var(--w-strong) (650)`);
    }
    if (/\.tsx?$/.test(f) && /€\s?\d/.test(code) && !rel.startsWith('content'))
      problems.push(`${at}  hard-coded price: ${line.trim().slice(0, 100)}`);
  });
}
if (problems.length) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`ok: ${files.length} files follow the token rules`);
