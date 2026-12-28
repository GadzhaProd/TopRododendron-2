// Sentences of the variety page, one thought a line: the lines under the name and the card (content/pages/soort.ts). The
// facts that have to be found at a glance are darker than the words around them; how the lines look is up to the place.
import Link from 'next/link';
import { Fragment } from 'react';
import type { Sentence } from '@/content/pages/soort';

export function Sentences({ of, className }: { of: readonly Sentence[]; className: string }) {
  return (
    <p className={className}>
      {of.map((sentence, i) => (
        <Fragment key={i}>
          {i ? ' ' : null}
          <span>
            {sentence.map((part, k) =>
              typeof part === 'string' ? (
                part
              ) : 'fact' in part ? (
                <b key={k}>{part.fact}</b>
              ) : (
                <Link key={k} href={part.href}>
                  {part.text}
                </Link>
              ),
            )}
          </span>
        </Fragment>
      ))}
    </p>
  );
}
