// The card under the photo and the order of a variety and of the substrate (owner, 27 and 30 Dec): what has to be known at
// a glance in a few large sentences, the rest in small ones, and the thing itself, cut out of a photo, growing out of the
// corner: a whole truss, or a heap of substrate. `ground` is its colour. Mockups: blok/9-a.html and blok/31.html in the
// thread of 27 Dec. Under it stand the page's quiet lines (CardLinks).
import Image from 'next/image';
import { Fragment, type CSSProperties } from 'react';
import type { Sentence, ValuePart } from '@/content/pages/soort';
import type { Cutout } from '@/content/varieties';
import { Part } from './Rows';
import { Sentences } from './Sentences';
import s from './InfoCard.module.css';

type Group = { title: string; sentences: readonly Sentence[] };

export function InfoCard({ ground, cutout, heap = false, voice, quiet }: { ground: string; cutout: Cutout; heap?: boolean; voice: Group; quiet: Group }) {
  const { src, width, height, wide, seen = 0.8 } = cutout;
  const place = { '--g': ground, '--w': wide.width, '--right': wide.right, '--per-seen': width / height / seen } as CSSProperties;
  return (
    <div className={[s.card, heap ? s.heap : ''].join(' ')} style={place}>
      <div className={s.words}>
        <h2 className="sr-only">{voice.title}</h2>
        <Sentences className={s.voice} of={voice.sentences} />
        <h2 className="sr-only">{quiet.title}</h2>
        <Sentences className={s.quiet} of={quiet.sentences} />
      </div>
      {/* decoration: the photo above shows the same and names it */}
      <div className={s.picture} aria-hidden="true">
        <Image
          src={src}
          width={width}
          height={height}
          alt=""
          sizes={heap ? '(min-width: 861px) 53vw, (min-width: 600px) 610px, (min-resolution: 2.5dppx) 86vw, 129vw' : '(min-width: 861px) 40vw, (min-width: 600px) 460px, (min-resolution: 2.5dppx) 64vw, 96vw'}
        />
      </div>
    </div>
  );
}

/** quiet lines under the card: a question and where its answer is */
export type CardLine = { question: string; value: readonly ValuePart[] };

export function CardLinks({ lines }: { lines: readonly CardLine[] }) {
  return (
    <p className={s.links}>
      {lines.map(l => (
        <span key={l.question}>
          {l.question}{' '}
          {l.value.map((part, i) => (
            <Fragment key={i}>
              <Part part={part} />
            </Fragment>
          ))}
        </span>
      ))}
    </p>
  );
}
