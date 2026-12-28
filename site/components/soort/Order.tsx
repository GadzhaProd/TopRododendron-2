'use client';
// The order of one variety: the size, the number, the substrate, the total and the cart button; on the phone also the
// small bar. Mockup: .so-buy and .so-bar (tools/soort.py, tools/soort.js). The size asked for by the catalogue comes in
// the address (?maat=60-80).

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { buy as copy } from '@/content/pages/soort';
import { addCopy, btw } from '@/content/shop';
import { largerSizesId } from '@/content/site';
import { sizesOf, substrate, type Variety } from '@/content/varieties';
import { cart, MAX_QTY, useCart } from '@/lib/cart';
import { euro, sizeText } from '@/lib/format';
import { BuyBar } from '../BuyBar';
import { Button } from '../Button';
import { ChoiceTile } from '../Choice';
import { QtyStepper } from '../QtyStepper';
import { Part } from './Rows';
import s from './Order.module.css';

/** The order with the size from the address: that size, if this variety is sold in it, else its first one. */
export function OrderFromAddress({ variety }: { variety: Variety }) {
  // the price list's "op aanvraag" leads to the line about the larger sizes: the router scrolls there, the focus follows
  useEffect(() => {
    if (window.location.hash === `#${largerSizesId}`) document.getElementById(largerSizesId)?.focus({ preventScroll: true });
  }, []);
  const asked = useSearchParams().get('maat');
  const size = sizesOf(variety).find(x => x.id === asked)?.id;
  // a new address (another size, another variety) starts the order afresh
  return <Order key={`${variety.slug} ${asked}`} variety={variety} initialSize={size} />;
}

export function Order({ variety, initialSize }: { variety: Variety; initialSize?: string }) {
  const sizes = sizesOf(variety);
  const firstSize = sizes[0].id;
  const [sizeId, setSizeId] = useState(initialSize ?? firstSize);
  const [qty, setQty] = useState(1);
  const [withSubstrate, setWithSubstrate] = useState(false);
  const id = useId();
  const ask = copy.ask(variety);

  const size = sizes.find(x => x.id === sizeId) ?? sizes[0];
  const bags = withSubstrate ? qty : 0;
  const total = qty * size.price + bags * substrate.price;

  /* the result in one sentence for a screen reader, a moment after the last change; silent when the page loads */
  const sentence = copy.said({ qty, name: variety.name, min: size.min, max: size.max, bags, total: euro(total) });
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
  /** the last order from this page that went into the cart: the phone's bar then leads to the cart */
  const [ordered, setOrdered] = useState('');
  const order = `${size.id} ${qty} ${bags}`;
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const add = (from: 'button' | 'bar') => {
    const line = inCart.lines.find(l => l.slug === variety.slug && l.sizeId === size.id);
    // the cart holds at most MAX_QTY of a line: say what really went in
    const newPlants = Math.min(qty, MAX_QTY - (line?.qty ?? 0));
    const newBags = Math.min(bags, MAX_QTY - inCart.bags);
    cart.addPlants(variety.slug, size.id, qty);
    cart.addBags(bags);
    timers.current.forEach(clearTimeout);
    setStatus('');
    setAdded(from);
    setOrdered(order);
    timers.current = [
      // emptied first, so a screen reader announces the same words again on a second tap
      setTimeout(() => setStatus(newPlants || newBags ? addCopy.status(newPlants, newBags) : ''), 60),
      setTimeout(() => setAdded(null), 2000),
    ];
  };

  // a page that comes back from the browser's memory starts fresh: one plant, no substrate, the size of the address
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setSizeId(initialSize ?? firstSize);
      setQty(1);
      setWithSubstrate(false);
      setOrdered('');
    };
    window.addEventListener('pageshow', onShow);
    return () => window.removeEventListener('pageshow', onShow);
  }, [initialSize, firstSize]);

  const button = useRef<HTMLDivElement>(null);

  return (
    <>
      <div className={s.buy} role="group" aria-label={copy.label}>
        <fieldset className={[s.set, s.sizes].join(' ')}>
          <legend>
            {copy.sizeLegend.main}
            <span>{copy.sizeLegend.rest}</span>
          </legend>
          <div className={s.sizeGrid} data-n={sizes.length}>
            {sizes.map(x => (
              <ChoiceTile
                key={x.id}
                name={`${id}-size`}
                value={x.id}
                label={sizeText(x.label)}
                sub={euro(x.price)}
                tick="corner"
                checked={size.id === x.id}
                onChange={() => setSizeId(x.id)}
              />
            ))}
          </div>
          {/* the line about the larger sizes is led to from the price list: it can take the focus */}
          <p className={s.ask} id={ask.id} tabIndex={ask.id ? -1 : undefined}>
            <b>{ask.term}</b>
            {ask.value.map((part, i) => (
              <Part key={i} part={part} />
            ))}
          </p>
        </fieldset>

        <div className={s.row}>
          <div>
            <label className={s.label} htmlFor={`${id}-qty`}>
              {copy.qtyLabel}
            </label>
            <QtyStepper
              className={s.stepper}
              inputId={`${id}-qty`}
              value={qty}
              max={MAX_QTY}
              onChange={setQty}
              groupLabel={copy.qtyLabel}
              lessLabel={copy.less}
              moreLabel={copy.more}
            />
          </div>
          <fieldset className={[s.set, s.substrate].join(' ')} aria-describedby={`${id}-gar`}>
            <legend>
              {copy.substrateLegend.main}
              <span>{copy.substrateLegend.rest}</span>
            </legend>
            <div className={s.tiles}>
              <ChoiceTile name={`${id}-sub`} value="1" label={copy.substrateYes} checked={withSubstrate} onChange={() => setWithSubstrate(true)} />
              <ChoiceTile name={`${id}-sub`} value="0" label={copy.substrateNo} checked={!withSubstrate} onChange={() => setWithSubstrate(false)} />
            </div>
            <p className={s.note} id={`${id}-gar`}>
              {copy.guaranteeNote.before}
              <Link href={copy.guaranteeNote.href}>{copy.guaranteeNote.link}</Link>
              {copy.guaranteeNote.after}
            </p>
          </fieldset>
        </div>

        <div className={s.total}>
          <p className={s.totalLabel}>
            {copy.total}
            <small>{btw.inclExcl}</small>
          </p>
          <p className={['t-headline', s.sum].join(' ')}>{euro(total)}</p>
        </div>
        <div className={s.add} ref={button}>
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
        line={copy.barLine(qty, size.label, withSubstrate)}
        answering={added === 'bar'}
        ordered={ordered !== ''}
        done={ordered === order && inCart.lines.some(l => l.slug === variety.slug && l.sizeId === size.id)}
        onAdd={() => add('bar')}
      />
    </>
  );
}
