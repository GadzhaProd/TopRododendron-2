// next/image without an image server (static export): the WebP copies made by scripts/build-images.mjs. Below the
// file's own width a copy of that width; from it up the full-size copy when one was kept, otherwise the file itself.
// Anything not in the manifest (SVG, other files) is served as it is.
import sizes from '@/content/image-sizes.json';

type ImageSizes = Record<string, { width: number; height: number; full?: boolean }>;

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const known = (sizes as ImageSizes)[src];
  if (!known || !src.startsWith('/img/')) return src;
  const name = src.slice('/img/'.length);
  if (width < known.width) return `/_img/${name}-${width}.webp`;
  return known.full ? `/_img/${name}-${known.width}.webp` : src;
}
