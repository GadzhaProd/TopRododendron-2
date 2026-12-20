// "Goed om te weten.": what holds for every variety, once.
import { Fragment, type ReactNode } from 'react';
import { info as copy, type InfoPart } from '@/content/pages/assortiment';
import Link from 'next/link';
import s from './Info.module.css';

function part(p: InfoPart): ReactNode {
  if (typeof p === 'string') return p;
  if ('keep' in p) return <span className="nowrap">{parts(p.keep)}</span>;
  if (p.external) {
    return (
      <a href={p.href} target="_blank" rel="noopener noreferrer">
        {p.text}
      </a>
    );
  }
  // tel: is a plain link; pages of the site go through the router
  return p.href.startsWith('/') ? <Link href={p.href}>{p.text}</Link> : <a href={p.href}>{p.text}</a>;
}

const parts = (value: InfoPart[]) => value.map((p, i) => <Fragment key={i}>{part(p)}</Fragment>);

export function Info() {
  return (
    <section id="weten" className={s.info} aria-labelledby="h-pi">
      <div className="frame">
        <h2 id="h-pi" className="t-headline">
          {copy.title}
        </h2>
        <p className={['t-lead', 'ink-2', s.lead].join(' ')}>{copy.lead}</p>
        <dl className={s.facts}>
          {copy.rows.map(row => (
            <div key={row.term}>
              <dt>{row.term}</dt>
              <dd>{parts(row.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
