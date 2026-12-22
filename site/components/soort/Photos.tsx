// The two photos of a variety: the bush in flower, then the flower from close by. On the phone the second one stands lower,
// below the order (its place: Photos.module.css; a screen reader hears both together, before the name). From 600 px one
// under the other, beside the order. Mockup: .so-pics.
import Image from 'next/image';
import { photos as copy } from '@/content/pages/soort';
import type { Variety } from '@/content/varieties';
import s from './Photos.module.css';

const SIZES = '(min-width: 600px) 48vw, 94vw';

export function Photos({ variety, className }: { variety: Variety; className?: string }) {
  const { bush, flower } = variety.photos;
  return (
    <div className={[s.pics, className ?? ''].join(' ')} role="group" aria-label={copy.label}>
      <figure className={s.bush}>
        <Image src={bush.src} alt={bush.alt} fill sizes={SIZES} style={{ objectPosition: variety.focus }} priority />
      </figure>
      <figure className={s.flower}>
        <Image src={flower.src} alt={flower.alt} fill sizes={SIZES} />
      </figure>
    </div>
  );
}
