// Responsive copies of the photos for the static export (no image server): for every raster file in public/img and
// every width next/image can ask for (lib/image-widths.json, shared with next.config.ts) below the file's own width,
// a WebP copy in public/_img/. At the file's own width a WebP copy is kept only when it is at least 20 % lighter than
// the file itself (a large JPEG); otherwise lib/image-loader.ts serves the original from that width up.
// SVG and anything else stays as it is: it is not in the manifest, so the loader hands out the file itself.
// Runs before `dev` and `build`; skips copies that are newer than their source.
//
// WebP at quality 80, effort 6: measured against the old optimizer (AVIF, next/image q75) on the hero, the field, a
// variety photo and both portraits, every copy is closer to the source (PSNR +0.7 to +11 dB) at 1.5–2.3 × the bytes.
// AVIF is not used in an <img srcset>: it cannot fall back, and iPhones and iPads before iOS 16.4 would show no photos.
//
// The main photo of a page (LEAD) has AVIF copies as well, for the <picture> of components/LeadPhoto.tsx, which does fall
// back. Quality 55: no difference to see beside the WebP copies on a phone, at 40 to 60 % of their bytes (31 Dec).
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'public/img');
const output = path.join(root, 'public/_img');
const manifestFile = path.join(root, 'content/image-sizes.json');
const raster = new Set(['.webp', '.jpg', '.jpeg', '.png']);
const { deviceSizes, imageSizes, avif: avifWidths } = JSON.parse(await fs.readFile(path.join(root, 'lib/image-widths.json'), 'utf8'));
const widths = [...new Set([...deviceSizes, ...imageSizes])].sort((a, b) => a - b);
const WEBP = { quality: 80, effort: 6 };
/** a copy at the file's own width must save at least this share of its bytes */
const FULL_SAVING = 0.2;
/** the main photos: the first screen, the bush of a variety, the substrate, the lorry */
const LEAD = /^(hero-field(-telefoon)?\.jpg|.+-2-lg\.webp|tuinturf-sm\.webp|gh-truck\.webp)$/;
const AVIF = { quality: 55, effort: 3 };

const fresh = async (file, than) => {
  try {
    return (await fs.stat(file)).mtimeMs >= than;
  } catch {
    return false;
  }
};

const manifest = {};
await fs.mkdir(output, { recursive: true });
const names = (await fs.readdir(source, { recursive: true }))
  .filter(n => raster.has(path.extname(n).toLowerCase()))
  .sort();

/** one source file: its copies and its manifest entry */
async function prepare(name) {
  const input = path.join(source, name);
  const stat = await fs.stat(input);
  if (!stat.isFile()) return;
  const rel = `/img/${name.split(path.sep).join('/')}`;
  const meta = await sharp(input).metadata();
  if (!meta.width || !meta.height) return;
  await fs.mkdir(path.dirname(path.join(output, name)), { recursive: true });

  for (const width of widths) {
    if (width >= meta.width) continue;
    const target = path.join(output, `${name}-${width}.webp`);
    if (await fresh(target, stat.mtimeMs)) continue;
    await sharp(input).resize({ width }).webp(WEBP).toFile(target);
  }

  // the file's own width: a copy only when it is clearly lighter; a marker remembers a "no"
  const full = path.join(output, `${name}-${meta.width}.webp`);
  const skip = path.join(output, `${name}-full.skip`);
  let hasFull = await fresh(full, stat.mtimeMs);
  if (!hasFull && !(await fresh(skip, stat.mtimeMs))) {
    const buffer = await sharp(input).webp(WEBP).toBuffer();
    if (buffer.length <= stat.size * (1 - FULL_SAVING)) {
      await fs.writeFile(full, buffer);
      hasFull = true;
    } else {
      await fs.writeFile(skip, '');
    }
  }
  const lead = LEAD.test(name);
  if (lead)
    for (const width of [...avifWidths.filter(w => w < meta.width), meta.width]) {
      const target = path.join(output, `${name}-${width}.avif`);
      if (!(await fresh(target, stat.mtimeMs))) await sharp(input).resize({ width }).avif(AVIF).toFile(target);
    }
  manifest[rel] = { width: meta.width, height: meta.height, ...(hasFull ? { full: true } : {}), ...(lead ? { avif: true } : {}) };
}

// one WebP encode runs on one core: several files at a time
let next = 0;
const worker = async () => {
  while (next < names.length) await prepare(names[next++]);
};
await Promise.all(Array.from({ length: Math.max(1, os.availableParallelism() - 1) }, worker));
const sorted = Object.fromEntries(Object.keys(manifest).sort().map(k => [k, manifest[k]]));
await fs.writeFile(manifestFile, `${JSON.stringify(sorted, null, 2)}\n`);
