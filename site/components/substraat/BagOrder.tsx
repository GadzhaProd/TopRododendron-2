'use client';
// The order of the substrate alone: the number of bags, the total and the cart button; on the phone also the small bar.
// The look is the variety page's order (../soort/Order.module.css). Mockup: .so-buy and .so-bar of substraat.html
// (tools/build_substraat.py, tools/substraat.js).

import { useEffect, useId, useRef, useState } from 'react';
import { buy as copy } from '@/content/pages/substraat';
import { addCopy } from '@/content/shop';
import { substrate } from '@/content/varieties';
import { cart, MAX_QTY, useCart } from '@/lib/cart';
import { euro } from '@/lib/format';
import { BuyBar } from '../BuyBar';
import { Button } from '../Button';
import { QtyStepper } from '../QtyStepper';
import order from '../soort/Order.module.css';
import s from './Substraat.module.css';

export function BagOrder() {
  const [qty, setQty] = useState(1);
  const id = useId();
  const total = qty * substrate.price;

  /* the result in one sentence for a screen reader, a moment after the last change; silent when the page loads */
  const sentence = copy.said(qty, euro(total));
  const [said, setSaid] = useState('');
  const lastSaid = useRef(sentence);
  useEffect(() => {
    if (sentence === lastSaid.current) return;
    const t = setTimeout(() => {
      lastSaid.current = sentence;
      setSaid(sentence);
    }, 600);
    return () => clearTimeout(t);
  }, [sentence]);

  /* into the cart: the button answers and the header cart counts; the cart itself stays closed, as in the mockup */
  const inCart = useCart();
  const [status, setStatus] = useState('');
  const [added, setAdded] = useState<'button' | 'bar' | null>(null);
  /** the last number of bags from this page that went into the cart: the phone's bar then leads to the cart */
  const [ordered, setOrdered] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const add = (from: 'button' | 'bar') => {
    // the cart holds at most MAX_QTY bags: say what really went in
    const newBags = Math.min(qty, MAX_QTY - inCart.bags);
    cart.addBags(qty);
    timers.current.forEach(clearTimeout);
    setStatus('');
    setAdded(from);
    setOrdered(qty);
    timers.current = [
      // emptied first, so a screen reader announces the same words again on a second tap
      setTimeout(() => setStatus(newBags ? addCopy.status(0, newBags) : ''), 60),
      setTimeout(() => setAdded(null), 2000),
    ];
  };

  // a page that comes back from the browser's memory starts fresh at one bag
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setQty(1);
      setOrdered(0);
    };
    window.addEventListener('pageshow', onShow);
    return () => window.removeEventListener('pageshow', onShow);
  }, []);

  const button = useRef<HTMLDivElement>(null);

  return (
    <>
      <div className={[order.buy, s.buy].join(' ')} role="group" aria-label={copy.label}>
        <div>
          <label className={order.label} htmlFor={`${id}-qty`}>
            {copy.qtyLabel}
          </label>
          <QtyStepper
            className={order.stepper}
            inputId={`${id}-qty`}
            value={qty}
            max={MAX_QTY}
            onChange={setQty}
            groupLabel={copy.qtyLabel}
            lessLabel={copy.less}
            moreLabel={copy.more}
          />
        </div>

        <div className={order.total}>
          <p className={order.totalLabel}>
            {copy.total}
            <small>{copy.totalNote}</small>
          </p>
          <p className={['t-headline', order.sum].join(' ')}>{euro(total)}</p>
        </div>
        <div className={order.add} ref={button}>
          <Button block onClick={() => add('button')}>
            {added === 'button' ? addCopy.added : addCopy.add}
          </Button>
        </div>
        <p className="sr-only" role="status">
          {status}
        </p>
        <p className="sr-only" aria-live="polite">
          {said}
        </p>
      </div>
      <BuyBar
        anchor={button}
        total={euro(total)}
        line={copy.barLine(qty)}
        answering={added === 'bar'}
        ordered={ordered > 0}
        done={ordered === qty && inCart.bags > 0}
        onAdd={() => add('bar')}
      />
    </>
  );
}
