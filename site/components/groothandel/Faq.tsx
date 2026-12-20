// The four questions, in the homepage's question list (two stacks from 861 px), all closed as in the approved mockup
// (its script that opened the first two looks for a block beside the form that the page no longer has).
import Link from 'next/link';
import { faq as copy } from '@/content/pages/groothandel';
import type { RichText } from '@/content/pages/home';
import f from '../home/Faq.module.css';
import s from './Info.module.css';

function Answer({ parts }: { parts: RichText }) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return part;
    return /^https?:/.test(part.href) ? (
      <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">
        {part.text}
      </a>
    ) : (
      <Link key={i} href={part.href}>
        {part.text}
      </Link>
    );
  });
}

export function Faq() {
  return (
    <section className={s.band} aria-labelledby="h-faq">
      <div className="frame">
        <h2 id="h-faq" className="t-headline">
          {copy.title}
        </h2>
        <div className={f.columns}>
          {copy.columns.map((column, c) => (
            <div key={c} className={f.column}>
              {column.map(q => (
                <details key={q.question}>
                  <summary>{q.question}</summary>
                  <p>
                    <Answer parts={q.answer} />
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
