// The pictures beside a shared link (WhatsApp, Facebook, a mail), 1200 × 630, in public/share/: the field for every page, and
// for a variety its flower and its bush side by side, with the logo on a white pill as in the header (owner, 31 Dec).
// Run by hand after a photo changes: node scripts/build-share.mjs  (Node 22.18+: it reads content/varieties.ts)
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { varieties } from '../content/varieties.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = p => path.join(root, 'public', p);
const W = 1200;
const H = 630;
const GAP = 8;

/** a photo cut to w × h, as `object-fit: cover` with this object-position does it */
async function cover(src, w, h, position = '50% 50%') {
  const [x, y] = position.split(' ').map(p => parseFloat(p) / 100);
  const meta = await sharp(file(src)).metadata();
  const scale = Math.max(w / meta.width, h / meta.height);
  const width = Math.ceil(meta.width * scale);
  const height = Math.ceil(meta.height * scale);
  return sharp(file(src)).resize(width, height).extract({ left: Math.round((width - w) * x), top: Math.round((height - h) * y), width: w, height: h }).toBuffer();
}

// the pill: 480 × 117 at 36 px from the foot, the logo 400 px wide in it
const pill = { w: 480, h: 117, left: (W - 480) / 2, top: H - 36 - 117 };
const plate = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><filter id="b" x="-20%" y="-60%" width="140%" height="240%"><feGaussianBlur stdDeviation="14"/></filter>` +
    `<rect x="${pill.left}" y="${pill.top + 10}" width="${pill.w}" height="${pill.h}" rx="${pill.h / 2}" fill="rgb(12,14,11)" fill-opacity="0.28" filter="url(#b)"/>` +
    `<rect x="${pill.left}" y="${pill.top}" width="${pill.w}" height="${pill.h}" rx="${pill.h / 2}" fill="rgb(252,251,248)" fill-opacity="0.96"/></svg>`,
);
const logo = await sharp(file('img/logo/top-rhododendrons-web.svg'), { density: 288 }).resize({ width: 400 }).toBuffer();

async function write(name, photos) {
  const { info } = await sharp({ create: { width: W, height: H, channels: 3, background: 'rgb(241,239,234)' } })
    .composite([...photos, { input: plate, left: 0, top: 0 }, { input: logo, left: pill.left + 36, top: pill.top + 18 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(file(`share/${name}.jpg`))
    .then(info => ({ info }));
  console.log(`${name}: ${Math.round(info.size / 1024)} KB`);
}

await fs.mkdir(file('share'), { recursive: true });
await write('veld', [{ input: await cover('img/hero-field.jpg', W, H, '50% 60%'), left: 0, top: 0 }]);
const half = (W - GAP) / 2;
for (const v of varieties)
  await write(v.slug, [
    { input: await cover(v.photos.flower.src, half, H), left: 0, top: 0 },
    { input: await cover(v.photos.bush.src, half, H, v.focus), left: half + GAP, top: 0 },
  ]);
