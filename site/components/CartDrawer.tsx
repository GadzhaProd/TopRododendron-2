'use client';
// The cart drawer (mockup: fase1c "cd"): a panel from the right, 440 px wide (full width on the phone), the lines with
// quantity steppers and a bin, the total incl. btw, the delivery line and "Verder naar bestellen".
// Opened from anywhere with cartDrawer.open(); closes on Escape, the backdrop, the close button or a link inside.

import { useEffect, useRef, useState } from 'react';
import { cartCopy } from '@/content/shop';
import { substrate } from '@/content/varieties';
import { cartDrawer, MAX_QTY, useCart, useCartDrawer } from '@/lib/cart';
import { euro, sizeText } from '@/lib/format';
import { Button } from './Button';
import { CartIcon, CloseIcon, TrashIcon } from './icons';
import { QtyStepper } from './QtyStepper';
import s from './CartDrawer.module.css';

export function CartDrawer() {
  const open = useCartDrawer();
  const c = useCart();
  // the panel stays mounted while it slides out
  const [closing, setClosing] = useState(false);
  const [prevOpen, setPrevOpen] = useState(open);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [fade, setFade] = useState(0);

  if (open !== prevOpen) {
    setPrevOpen(open);
    setClosing(!open);
  }
  const shown = open || closing;

  // the slide-out ends: unmount (immediately with reduced motion)
  useEffect(() => {
    if (!closing) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setClosing(false), reduce ? 0 : 450);
    return () => clearTimeout(t);
  }, [closing]);

  useEffect(() => {
    if (open) closeRef.current?.focus();
    document.documentElement.classList.toggle('cart-locked', open);
  }, [open]);

  // the list's fading lower edge while there is more to scroll
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const edge = () => {
      const max = el.scrollHeight - el.clientHeight;
      setFade(max > 2 ? Math.max(0, Math.min(56, max - el.scrollTop)) : 0);
    };
    const r = requestAnimationFrame(edge);
    el.addEventListener('scroll', edge, { passive: true });
    window.addEventListener('resize', edge);
    return () => {
      cancelAnimationFrame(r);
      el.removeEventListener('scroll', edge);
      window.removeEventListener('resize', edge);
    };
  }, [shown, c.lines.length, c.bags]);

  // after a line is removed, focus the next bin (or the close button)
  const focusAfterRemove = () =>
    requestAnimationFrame(() => (panelRef.current?.querySelector<HTMLElement>('[data-remove]') ?? closeRef.current)?.focus());

  if (!shown) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') cartDrawer.close();
    if (e.key !== 'Tab' || !panelRef.current) return;
    const f = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])'));
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const words = [c.plants ? cartCopy.plants(c.plants) : '', c.bags ? cartCopy.bags(c.bags) : ''].filter(Boolean).join(', ');

  const row = (
    key: string,
    title: string,
    sub: string,
    qty: number,
    amount: number,
    unit: string,
    setQty: (n: number) => void,
    remove: () => void,
  ) => (
    <li key={key} className={s.line}>
      <p>
        <b>{title}</b>
        <span>{sub}</span>
      </p>
      <p className={s.amount}>{euro(amount)}</p>
      <div className={s.controls}>
        <QtyStepper
          value={qty}
          min={1}
          max={MAX_QTY}
          onChange={setQty}
          groupLabel={cartCopy.qtyGroup(title)}
          lessLabel={cartCopy.less(unit)}
          moreLabel={cartCopy.more(unit)}
        />
        <button
          type="button"
          className={s.remove}
          title={cartCopy.removeTitle}
          aria-label={cartCopy.remove(title)}
          data-remove
          onClick={() => {
            remove();
            focusAfterRemove();
          }}
        >
          <TrashIcon size={20} />
        </button>
      </div>
    </li>
  );

  return (
    <div className={[s.drawer, open ? s.open : ''].join(' ')} id="winkelwagen" role="dialog" aria-modal="true" aria-labelledby="cd-h" onKeyDown={onKeyDown}>
      <div className={s.backdrop} onClick={() => cartDrawer.close()} />
      <div className={s.panel} ref={panelRef}>
        <div className={s.head}>
          <div>
            <h2 id="cd-h">{cartCopy.title}</h2>
            {c.count ? <p className={s.n}>{words}</p> : null}
          </div>
          <button type="button" ref={closeRef} className={s.close} aria-label={cartCopy.close} onClick={() => cartDrawer.close()}>
            <CloseIcon />
          </button>
        </div>

        {c.empty ? (
          <div className={s.empty}>
            <span className={s.emptyIcon}>
              <CartIcon size={28} strokeWidth={1.5} />
            </span>
            <p className={s.emptyTitle}>{cartCopy.emptyTitle}</p>
            <p>{cartCopy.emptyText}</p>
            <Button href={cartCopy.emptyCta.href} onClick={() => cartDrawer.close()}>
              {cartCopy.emptyCta.label}
            </Button>
          </div>
        ) : (
          <div className={s.filled}>
            <ul
              ref={listRef}
              className={[s.list, fade > 0.5 ? s.more : ''].join(' ')}
              style={{ ['--f' as string]: `${fade}px` }}
              aria-label={cartCopy.listLabel}
            >
              {c.lines.map((l, i) =>
                row(
                  `${l.slug}-${l.sizeId}`,
                  `${l.name} ${sizeText(l.sizeLabel)}`,
                  `${euro(l.price)} ${cartCopy.perPlant}`,
                  l.qty,
                  l.amount,
                  'plant',
                  n => c.setLineQty(i, n),
                  () => c.removeLine(i),
                ),
              )}
              {c.bags
                ? row(
                    'bags',
                    substrate.name,
                    `${substrate.bagLong}, ${euro(c.bagPrice)} per zak`,
                    c.bags,
                    c.bagsAmount,
                    'zak',
                    n => c.setBags(n),
                    () => c.setBags(0),
                  )
                : null}
            </ul>
            <div className={s.sum}>
              <p className={s.total}>
                <span>
                  {cartCopy.total}
                  <small>{cartCopy.totalNote}</small>
                </span>
                <b>{euro(c.total)}</b>
              </p>
              <p className={s.delivery}>
                <span className={s.dl}>{c.onlySubstrate ? cartCopy.onlySubstrateLong : cartCopy.deliveryLong}</span>
                <span className={s.ds}>{c.onlySubstrate ? cartCopy.onlySubstrateShort : cartCopy.deliveryShort}</span>
              </p>
              <Button href={cartCopy.checkout.href} block onClick={() => cartDrawer.close()}>
                {cartCopy.checkout.label}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

