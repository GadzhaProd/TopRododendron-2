'use client';
// The order as a calm typographic receipt (owner, 30 Nov): the lines, the totals and, for a private buyer, the
// guarantee and cancellation lines. Used by the summary card, the phone's overview and the confirmation.
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { summary as copy, terms } from '@/content/pages/bestellen';
import { foldLines, type OrderLine } from '@/lib/checkout/order';
import { euro, sizeText } from '@/lib/format';
import s from './Receipt.module.css';

/** fold: up to four lines in full; with more, the first three and one line that opens the rest */
export function Lines({ lines, fold = false }: { lines: OrderLine[]; fold?: boolean }) {
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  /** on a low screen the card's list scrolls (Receipt.module.css); then the keyboard must be able to reach it */
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const watch = () => setScrolls(el.scrollHeight > el.clientHeight + 1);
    watch();
    const observer = new ResizeObserver(watch);
    observer.observe(el);
    return () => observer.disconnect();
  }, [lines.length, open]);
  const folded = fold && !open ? foldLines(lines) : { shown: lines, rest: null };
  const more = () => {
    flushSync(() => setOpen(true));
    list.current?.querySelectorAll('li')[3]?.focus();
  };
  return (
    <ul ref={list} className={s.lines} role="list" tabIndex={scrolls ? 0 : undefined} aria-label={scrolls ? copy.title : undefined}>
      {folded.shown.map((l, i) => (
        <li key={`${l.name}-${l.size}`} tabIndex={fold && open && i === 3 ? -1 : undefined}>
          <span className={s.qty}>{l.qty}&nbsp;×</span>
          <p>
            <b>{l.name}</b> <span className={s.size}>{sizeText(l.size)}</span>
          </p>
          <p className={s.amount}>{euro(l.amount)}</p>
        </li>
      ))}
      {folded.rest ? (
        <li>
          <span />
          <button type="button" className={s.more} aria-expanded="false" onClick={more}>
            {copy.more(folded.rest.sorts, folded.rest.substrate)}
          </button>
          <p className={s.amount}>{euro(folded.rest.amount)}</p>
        </li>
      ) : null}
    </ul>
  );
}

export function Totals({
  way,
  goods,
  delivery,
  total,
  plants,
  bags,
  className,
}: {
  way: '' | 'bezorgen' | 'afhalen';
  goods: number;
  delivery: number;
  total: number;
  plants: number;
  bags: number;
  className?: string;
}) {
  return (
    <dl className={[s.totals, className ?? ''].join(' ')}>
      <div>
        <dt>{!plants ? copy.substrate : bags ? copy.plantsAndSubstrate : copy.plants}</dt>
        <dd>{euro(goods)}</dd>
      </div>
      <div>
        <dt>{!way ? copy.noWay : way === 'bezorgen' ? copy.delivery : copy.pickup}</dt>
        {/* pick-up: no amount and no "Gratis" (owner, 2 Dec) */}
        <dd>{way === 'bezorgen' ? euro(delivery) : way ? '' : copy.noWayValue}</dd>
      </div>
      <div className={s.total}>
        <dt>
          {copy.total}
          <small>{copy.totalNote}</small>
        </dt>
        <dd className="t-headline">{euro(total)}</dd>
      </div>
    </dl>
  );
}

/** A business order has no guarantee and no withdrawal right; `batch` adds the line for 25 plants or more. */
export function Terms({ plants, bags, business, batch = false }: { plants: number; bags: number; business: boolean; batch?: boolean }) {
  return (
    <>
      {business ? null : (
        <p className={s.terms}>
          {plants ? (
            <>
              {terms.plants.before}
              <Link href={terms.plants.guarantee.href}>{terms.plants.guarantee.text}</Link>
              {terms.plants.middle}
              <Link href={terms.plants.withdrawal.href}>{terms.plants.withdrawal.text}</Link>
              {bags ? terms.plants.substrate : ''}
              {terms.plants.end}
            </>
          ) : (
            <>
              <Link href={terms.substrateOnly.link.href}>{terms.substrateOnly.link.text}</Link>
              {terms.substrateOnly.after}
            </>
          )}
        </p>
      )}
      {batch && plants >= 25 ? (
        <p className={[s.terms, s.batch].join(' ')}>
          {terms.batch.text}
          <Link href={terms.batch.link.href}>{terms.batch.link.text}</Link>.
        </p>
      ) : null}
    </>
  );
}
