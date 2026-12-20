import sizes from '@/content/image-sizes.json';

type ImageSizes = Record<string, { width: number; height: number }>;

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const known = (sizes as ImageSizes)[src];
  if (!known || width >= known.width || !src.startsWith('/img/')) return src;
  return `/_img/${src.slice('/img/'.length)}-${width}.webp`;
}
