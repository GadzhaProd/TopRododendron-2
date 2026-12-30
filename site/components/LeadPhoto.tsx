// The main photo of a page, the one a visitor waits for: AVIF where the browser knows it, else the WebP copies, and first in
// line on a slow connection. It fills its box like <Image fill>. `phone` is a narrower cut of the same photo for an upright
// screen below 600 px, where `object-fit: cover` would throw most of the width away: the same picture, a quarter of the bytes.
// `sizes` may ask a 3x screen for fewer pixels than it has (min-resolution): on a phone nobody sees more than two per point.
import { getImageProps } from 'next/image';
import type { CSSProperties } from 'react';
import { avifSrcSet } from '@/lib/image-loader';

type Cut = { src: string; sizes: string };

/** everything but a phone held upright */
const WIDE = '(min-width: 600px), (min-aspect-ratio: 3/4)';

export function LeadPhoto({ src, sizes, alt, style, phone }: Cut & { alt: string; style?: CSSProperties; phone?: Cut }) {
  const webp = (cut: Cut) => getImageProps({ ...cut, alt, fill: true, style, loading: 'eager', fetchPriority: 'high' }).props;
  const wide = { src, sizes };
  const last = phone ?? wide;
  return (
    <picture>
      {phone ? (
        <>
          <source media={WIDE} type="image/avif" sizes={sizes} srcSet={avifSrcSet(src)} />
          <source media={WIDE} sizes={sizes} srcSet={webp(wide).srcSet} />
        </>
      ) : null}
      <source type="image/avif" sizes={last.sizes} srcSet={avifSrcSet(last.src)} />
      <img {...webp(last)} alt={alt} />
    </picture>
  );
}
