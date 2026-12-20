'use client';
// "Het jaar rond": the year in twelve months with a bar for each job; the month we are in is a pale column with its
// letter in moss. The bars are for the eye, the words after them say the same to a screen reader. The month is the
// visitor's, so it is set in the browser.
import { useSyncExternalStore } from 'react';
import { calendar as copy } from '@/content/pages/plantgids';
import s from './Calendar.module.css';

const noChange = () => () => {};
const thisMonth = () => new Date().getMonth() + 1;
const unknown = () => 0;

export function Calendar() {
  const month = useSyncExternalStore(noChange, thisMonth, unknown);
  const now = month ? <u className={s.now} style={{ gridColumn: month }} /> : null;
  return (
    <>
      <ol className={s.cal} aria-label={copy.label}>
        <li className={s.months} aria-hidden="true">
          <span className={s.job} />
          <span className={s.track}>
            {now}
            {copy.months.map((letter, i) => (
              <b key={i} className={i + 1 === month ? s.current : undefined} style={{ gridColumn: i + 1 }}>
                {letter}
              </b>
            ))}
          </span>
        </li>
        {copy.rows.map(row => (
          <li key={row.label}>
            <span className={s.job}>{row.label}</span>
            <span className={s.track} aria-hidden="true">
              {now}
              {row.bars.map(bar => (
                <i key={bar.from} className={bar.best ? undefined : s.also} style={{ gridColumn: `${bar.from} / ${bar.to + 1}` }} />
              ))}
            </span>
            <span className="sr-only">: {row.words}</span>
          </li>
        ))}
      </ol>
      <p className={s.key}>
        <span>{copy.keyBest}</span>
        <span className={s.also}>{copy.keyAlso}</span>
      </p>
    </>
  );
}
