'use client';
// "Uw bestelling.": the card beside the form from 1024 px; below it a bar with the total that opens to the lines. On
// the confirmation it is the receipt. Mockup: aside.bs-sum.
import { useState, type ReactNode } from 'react';
import { summary as copy } from '@/content/pages/bestellen';
import { cartDrawer } from '@/lib/cart';
import type { OrderLine } from '@/lib/checkout/order';
import { euro } from '@/lib/format';
import { ChevronDownIcon } from '../icons';
import { Lines, Terms, Totals } from './Receipt';
import s from './Summary.module.css';

export type SummaryData = {
  lines: OrderLine[];
  way: '' | 'bezorgen' | 'afhalen';
  goods: number;
  delivery: number;
  total: number;
  plants: number;
  bags: number;
  business: boolean;
};

export function Summary({ data, receipt = false, className, children }: { data: SummaryData; receipt?: boolean; className?: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const noWay = !data.way;
  return (
    <aside className={className} aria-labelledby="h-sum">
      <div className={[s.card, receipt ? s.receipt : '', open ? s.open : ''].join(' ')}>
        <div className={s.head}>
          <div className={s.title}>
            <h2 id="h-sum" className="t-subhead">
              {copy.title}
            </h2>
            {receipt ? null : <span className={s.count}>{copy.count(data.plants, data.bags)}</span>}
          </div>
          {receipt ? null : (
            <>
              <button
                type="button"
                className={s.edit}
                aria-haspopup="dialog"
                aria-controls="winkelwagen"
                onClick={e => cartDrawer.open(e.currentTarget)}
              >
                {copy.edit}
              </button>
              <button
                type="button"
                className={s.toggle}
                aria-expanded={open}
                aria-controls="bs-body"
                aria-label={copy.toggleLabel(open, euro(data.total), noWay)}
                onClick={() => setOpen(o => !o)}
              >
                <span className={s.sum}>
                  <b className="t-subhead">{euro(data.total)}</b>
                  {/* the space keeps the visible words the same as the button's name */}
                  {noWay ? <small> {copy.noDelivery}</small> : null}
                </span>
                <ChevronDownIcon size={18} />
              </button>
            </>
          )}
        </div>
        <div className={s.body} id="bs-body">
          <Lines lines={data.lines} />
          {children}
          <Totals {...data} />
          <Terms plants={data.plants} bags={data.bags} business={data.business} batch={!receipt} />
        </div>
      </div>
    </aside>
  );
}
