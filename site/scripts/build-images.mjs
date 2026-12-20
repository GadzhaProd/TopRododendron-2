// Responsive copies of the photos for the static export (no image server): for every raster file in public/img and
// every width next/image can ask for (lib/image-widths.json, shared with next.config.ts) below the file's own width,
// a WebP copy in public/_img/. lib/image-loader.ts serves those copies, and the original file from the source width up.
// SVG and anything else stays as it is: it is not in the manifest, so the loader hands out the file itself.
// Runs before `dev` and `build`; skips copies that are newer than their source.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'public/img');
const output = path.join(root, 'public/_img');
const manifestFile = path.join(root, 'content/image-sizes.json');
const raster = new Set(['.webp', '.jpg', '.jpeg', '.png']);
const { deviceSizes, imageSizes } = JSON.parse(await fs.readFile(path.join(root, 'lib/image-widths.json'), 'utf8'));
const widths = [...new Set([...deviceSizes, ...imageSizes])].sort((a, b) => a - b);
// WebP, a little above next/image's default quality of 75, so a copy is never softer than the old optimizer's
const QUALITY = 80;

const manifest = {};
await fs.mkdir(output, { recursive: true });
for (const name of (await fs.readdir(source, { recursive: true })).sort()) {
  if (!raster.has(path.extname(name).toLowerCase())) continue;
  const input = path.join(source, name);
  const stat = await fs.stat(input);
  if (!stat.isFile()) continue;
  const rel = `/img/${name.split(path.sep).join('/')}`;
  const meta = await sharp(input).metadata();
  if (!meta.width || !meta.height) continue;
  manifest[rel] = { width: meta.width, height: meta.height };
  for (const width of widths) {
    if (width >= meta.width) continue;
    const target = path.join(output, `${name}-${width}.webp`);
    try {
      if ((await fs.stat(target)).mtimeMs >= stat.mtimeMs) continue;
    } catch {}
    await fs.mkdir(path.dirname(target), { recursive: true });
    await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(target);
  }
}
await fs.writeFile(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
