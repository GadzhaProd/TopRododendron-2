import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'public/img');
const output = path.join(root, 'public/_img');
const manifestFile = path.join(root, 'content/image-sizes.json');
const widths = [360, 390, 480, 640, 768, 900, 1024, 1280, 1440, 1920, 2880, 64, 96, 128, 192, 256, 320, 400];
const manifest = {};
await fs.mkdir(output, { recursive: true });
for (const name of (await fs.readdir(source, { recursive: true })).sort()) {
  const input = path.join(source, name);
  const stat = await fs.stat(input);
  if (!stat.isFile()) continue;
  const rel = `/img/${name.split(path.sep).join('/')}`;
  const meta = await sharp(input).metadata();
  manifest[rel] = { width: meta.width, height: meta.height };
  for (const width of widths) {
    if (!meta.width || width >= meta.width) continue;
    const target = path.join(output, `${name}-${width}.webp`);
    try { if ((await fs.stat(target)).mtimeMs >= stat.mtimeMs) continue; } catch {}
    await fs.mkdir(path.dirname(target), { recursive: true });
    await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target);
  }
}
await fs.writeFile(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
