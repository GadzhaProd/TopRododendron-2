// The card under the photos and the order (owner, 27 Dec): delivery, pick-up and guarantee in three sentences, the plant's
// needs in two, and a whole truss of its flower, cut out of a photo, growing out of the corner. Its colour is the
// flower's (`glow`). Mockup: blok/9-a.html in the thread of 27 Dec.
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { about, info } from '@/content/pages/soort';
import type { Variety } from '@/content/varieties';
import { Sentences } from './Sentences';
import s from './FlowerCard.module.css';

export function FlowerCard({ variety: v }: { variety: Variety }) {
  const { src, width, height, wide, seen = 0.8, shift = 0 } = v.cutout;
  const place = { '--g': v.ground ?? v.glow, '--w': wide.width, '--right': wide.right, '--per-seen': width / height / seen, '--shift': shift, '--most': shift ? '110%' : '96%' } as CSSProperties;
  return (
    <div className={s.card} style={place}>
      <div className={s.words}>
        <h2 className="sr-only">{info.title}</h2>
        <Sentences className={s.voice} of={info.sentences} />
        <h2 className="sr-only">{about.title}</h2>
        <Sentences className={s.quiet} of={about.sentences(v)} />
      </div>
      {/* decoration: the photo above shows the flower and names it */}
      <div className={s.flower} aria-hidden="true">
        <Image src={src} width={width} height={height} alt="" sizes="(min-width: 861px) 40vw, (min-width: 600px) 460px, 96vw" />
      </div>
    </div>
  );
}
