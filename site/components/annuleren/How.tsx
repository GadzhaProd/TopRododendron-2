// "Zo werkt het.": the rules of cancelling as four moments on a line, with the link to the terms and the way to a person.
// On a tablet the line stands in two columns, read down: the plants, then the substrate and the money.
// Mockup: aside.an-how (the timeline of 12 Dec, designed by an independent review). Texts: content/pages/annuleren.ts.
import { how } from '@/content/pages/annuleren';
import { RichText } from '../doc/RichText';
import Link from 'next/link';
import s from './How.module.css';

export function How({ className }: { className?: string }) {
  return (
    <aside className={[s.how, className ?? ''].join(' ')} aria-labelledby="h-how">
      <h2 id="h-how" className="t-title">
        {how.title}
      </h2>
      <ol className={s.tl} role="list">
        {how.moments.map(moment => (
          <li key={moment.title}>
            <h3>{moment.title}</h3>
            <p>
              <b>{moment.strong}</b>
              <RichText text={moment.text} />
            </p>
          </li>
        ))}
      </ol>
      <div className={s.end}>
        <p>
          <Link href={how.more.href}>{how.more.text}</Link>
        </p>
        <p className={s.contact}>
          <span>{how.contact.lead}</span> <RichText text={how.contact.line} />
        </p>
      </div>
    </aside>
  );
}
