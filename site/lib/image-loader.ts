// next/image without an image server (static export): the WebP copies made by scripts/build-images.mjs. Below the
// file's own width a copy of that width; from it up the full-size copy when one was kept, otherwise the file itself.
// Anything not in the manifest (SVG, other files) is served as it is.
import sizes from '@/content/image-sizes.json';
import widths from './image-widths.json';

type ImageSizes = Record<string, { width: number; height: number; full?: boolean; avif?: boolean }>;

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const known = (sizes as ImageSizes)[src];
  if (!known || !src.startsWith('/img/')) return src;
  const name = src.slice('/img/'.length);
  if (width < known.width) return `/_img/${name}-${width}.webp`;
  return known.full ? `/_img/${name}-${known.width}.webp` : src;
}

/** the AVIF copies of a main photo, for a <source> (components/LeadPhoto.tsx) */
export function avifSrcSet(src: string): string {
  const known = (sizes as ImageSizes)[src];
  if (!known?.avif) throw new Error(`No AVIF copies of ${src}: add it to LEAD in scripts/build-images.mjs`);
  const name = src.slice('/img/'.length);
  return [...widths.avif.filter(w => w < known.width), known.width].map(w => `/_img/${name}-${w}.avif ${w}w`).join(', ');
}
