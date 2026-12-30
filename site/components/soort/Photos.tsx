'use client';
// The two photos of a variety: the bush in flower, then the flower from close by. On the phone they lie side by side, to
// swipe through, with the edge of the second one in sight (owner, 27 Dec); from 600 px one under the other, beside the
// order; from 1280 px the bush alone, as tall as the column beside it: the flower is in the card below.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { photos as copy } from '@/content/pages/soort';
import type { Variety } from '@/content/varieties';
import { LeadPhoto } from '../LeadPhoto';
import s from './Photos.module.css';

const SIZES = '(min-width: 600px) 48vw, (min-resolution: 2.5dppx) 64vw, 86vw';

export function Photos({ variety, className }: { variety: Variety; className?: string }) {
  const { bush, flower } = variety.photos;
  /* a strip that can be scrolled is reached with the keyboard too (the arrow keys move it); where it stands still it is
     no stop of the Tab key */
  const strip = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const seen = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth + 1));
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return (
    <div ref={strip} className={[s.pics, className ?? ''].join(' ')} role="group" aria-label={copy.label} tabIndex={scrolls ? 0 : undefined}>
      <figure className={s.bush}>
        <LeadPhoto src={bush.src} alt={bush.alt} sizes={SIZES} style={{ objectPosition: variety.focus }} />
      </figure>
      <figure className={s.flower}>
        <Image src={flower.src} alt={flower.alt} fill sizes={SIZES} />
      </figure>
    </div>
  );
}
