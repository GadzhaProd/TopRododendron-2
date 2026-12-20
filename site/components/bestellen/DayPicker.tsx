'use client';
// Step 2, "Wanneer komt het u uit?": a month between two arrows, eight weeks from next Monday; weekends and holidays
// faint, Saturdays open for pick-up only. No day means as soon as possible; a chosen day is cleared with "Wissen" or by
// tapping it again. Mockup: .w4-cal.
import { useMemo, useRef, useState } from 'react';
import { calendar as copy } from '@/content/pages/bestellen';
import { calendarMonths } from '@/lib/checkout/dates';
import { ChevronRightIcon } from '../icons';
import { dayWords } from './words';
import s from './Calendar.module.css';

const capital = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export function DayPicker({
  today,
  value,
  pickup,
  saturdayDropped,
  onPick,
}: {
  today: Date;
  value: string;
  pickup: boolean;
  saturdayDropped: boolean;
  onPick: (day: string) => void;
}) {
  const months = useMemo(() => calendarMonths(today), [today]);
  const [index, setIndex] = useState(() => Math.max(0, months.findIndex(m => m.days.some(d => d.iso === value))));
  const grid = useRef<HTMLDivElement>(null);
  /** the chosen day a pointer went down on: its click takes the choice away */
  const was = useRef('');
  const month = months[index];

  const clear = (focus: string) => {
    onPick('');
    grid.current?.querySelector<HTMLInputElement>(focus)?.focus();
  };

  return (
    <div className={s.wrap}>
      <div role="radiogroup" aria-labelledby="h-sw" aria-describedby="h-wkh">
        <div className={s.calendar}>
          <div className={s.nav}>
            <button type="button" className={s.arrow} aria-label={copy.previous} disabled={index === 0} onClick={() => setIndex(index - 1)}>
              <ChevronRightIcon size={18} className={s.back} />
            </button>
            <p className={s.caption} aria-live="polite">
              {capital(copy.months[month.month])} {month.year}
            </p>
            <button type="button" className={s.arrow} aria-label={copy.next} disabled={index === months.length - 1} onClick={() => setIndex(index + 1)}>
              <ChevronRightIcon size={18} />
            </button>
          </div>
          <div className={[s.heads, pickup ? s.saturdays : ''].join(' ')} aria-hidden="true">
            {copy.heads.map(h => (
              <span key={h}>{h}</span>
            ))}
          </div>
          <div ref={grid} className={s.grid} key={month.month}>
            {Array.from({ length: month.lead }, (_, i) => (
              <span key={i} aria-hidden="true" />
            ))}
            {month.days.map(d =>
              d.open ? (
                <label key={d.iso} className={s.day} onPointerDown={() => (was.current = d.iso === value ? d.iso : '')}>
                  <input
                    type="radio"
                    name="day"
                    value={d.iso}
                    checked={value === d.iso}
                    disabled={d.weekday === 6 && !pickup}
                    aria-label={`${copy.daysLong[d.weekday]} ${d.day} ${copy.months[month.month]}`}
                    onChange={() => onPick(d.iso)}
                    onClick={e => {
                      if (was.current !== d.iso) return;
                      was.current = '';
                      e.preventDefault();
                      clear(`input[value="${d.iso}"]`);
                    }}
                  />
                  <span>
                    <b>{d.day}</b>
                  </span>
                </label>
              ) : (
                // a closed day is an inactive option (WCAG 1.4.3 asks no contrast of it), kept out of the screen reader's way
                <label key={d.iso} className={[s.day, s.closed, d.off ? s.off : ''].join(' ')} aria-hidden="true">
                  <input type="radio" disabled tabIndex={-1} />
                  <span>
                    <b>{d.day}</b>
                  </span>
                </label>
              ),
            )}
          </div>
          {value ? (
            <div className={s.chosen}>
              <p aria-live="polite">{copy.chosen(dayWords(value))}</p>
              <button type="button" className={s.clear} onClick={() => clear('input:not(:disabled)')}>
                {copy.clear}
              </button>
            </div>
          ) : null}
        </div>
      </div>
      <div role="status">{saturdayDropped ? <p className={s.saturday}>{copy.saturday}</p> : null}</div>
      {/* kept for aria-describedby while a day is chosen */}
      <p className={s.hint} id="h-wkh" hidden={!!value}>
        {copy.none}
      </p>
    </div>
  );
}
