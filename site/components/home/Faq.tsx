// The frequent questions (#vragen): four <details>, in two stacks from 861 px.

import Link from 'next/link';
import { faq as copy, type RichText } from '@/content/pages/home';
import s from './Faq.module.css';

function Answer({ parts }: { parts: RichText }) {
  return parts.map((p, i) =>
    typeof p === 'string' ? (
      p
    ) : (
      <Link key={i} href={p.href}>
        {p.text}
      </Link>
    ),
  );
}

export function Faq() {
  return (
    <section id="vragen" className={s.faq} aria-labelledby="h-vragen">
      <div className={['frame', s.in].join(' ')}>
        <h2 id="h-vragen" className="t-headline">
          {copy.title}
        </h2>
        <div className={s.columns}>
          {copy.columns.map((column, c) => (
            <div key={c} className={s.column}>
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
