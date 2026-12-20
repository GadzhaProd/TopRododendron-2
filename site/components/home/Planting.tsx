'use client';
// "Planten kan het hele jaar.": the line for the month we are in and a small calendar (planting and flowering), the
// current month as a pale column. The month is the visitor's, so it is set in the browser.
import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { planting as copy } from '@/content/pages/home';
import s from './Planting.module.css';

const noChange = () => () => {};
const thisMonth = () => new Date().getMonth() + 1;
const unknown = () => 0;

export function Planting() {
  const month = useSyncExternalStore(noChange, thisMonth, unknown);
  const now = month ? <u className={s.now} style={{ gridColumn: month }} /> : null;
  return (
    <section id="planttijd" aria-labelledby="h-jaar">
      <div className={['frame', s.in].join(' ')}>
        <div className={s.grid}>
          <div>
            <h2 id="h-jaar" className="t-headline">
              {copy.title[0]} <br />
              {copy.title[1]}
            </h2>
            {month ? (
              <p className={['t-lead', s.line].join(' ')}>
                <b>{copy.nowLead(copy.months[month - 1].name)}</b> {copy.nowText(month)}
              </p>
            ) : null}
          </div>
          <div className={s.right}>
            <ol className={s.cal} aria-hidden="true">
              <li className={s.head}>
                <span />
                <span className={s.track}>
                  {now}
                  {copy.months.map((m, i) => (
                    <b key={m.short} className={i + 1 === month ? s.current : undefined} style={{ gridColumn: i + 1 }}>
                      <span className={s.letter}>{m.letter}</span>
                      <span className={s.short}>{m.short}</span>
                    </b>
                  ))}
                </span>
              </li>
              {copy.rows.map(row => (
                <li key={row.label}>
                  <span className={s.label}>{row.label}</span>
                  <span className={s.track}>
                    {now}
                    {row.bars.map(bar => (
                      <i
                        key={bar.from + '-' + bar.to}
                        className={[s[row.tone], bar.light ? s.light : ''].join(' ')}
                        style={{ gridColumn: `${bar.from} / ${bar.to}` }}
                      />
                    ))}
                  </span>
                </li>
              ))}
            </ol>
            <p className={s.caption}>
              <span>{copy.caption[0]}</span> <span>{copy.caption[1]}</span>
            </p>
          </div>
          <p className={s.more}>
            <Link href={copy.more.href}>{copy.more.label}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
