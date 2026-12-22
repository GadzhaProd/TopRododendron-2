'use client';
// The cart drawer (mockup: fase1c "cd"): a panel from the right, 440 px wide (full width on the phone), the lines with
// quantity steppers and a bin, the total incl. btw, the delivery line and "Verder naar bestellen".
// Opened from anywhere with cartDrawer.open(); closes on Escape, the backdrop, the close button or a link inside.
// The bin takes a line out at once; "Zet terug" stands in its place for a few seconds, until the drawer closes at most.

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { cartCopy } from '@/content/shop';
import { substrate } from '@/content/varieties';
import { BAGS, cart, cartDrawer, lineKey, MAX_QTY, useCart, useCartDrawer } from '@/lib/cart';
import { euro, sizeText } from '@/lib/format';
import { Button } from './Button';
import { CartIcon, CloseIcon, TrashIcon } from './icons';
import { QtyStepper } from './QtyStepper';
import s from './CartDrawer.module.css';

const UNDO_MS = 6000;

/** in the place of a line just taken out; it stays as long as it is pointed at or has the focus */
function Removed({ id, title, onUndo }: { id: string; title: string; onUndo: () => void }) {
  const [pointed, setPointed] = useState(false);
  const [focused, setFocused] = useState(false);
  const held = pointed || focused;
  useEffect(() => {
    if (held) return;
    const t = setTimeout(() => cart.forget(id), UNDO_MS);
    return () => clearTimeout(t);
  }, [held, id]);
  return (
    <li
      className={[s.line, s.removed].join(' ')}
      onPointerEnter={() => setPointed(true)}
      onPointerLeave={() => setPointed(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {cartCopy.removed}
      <button type="button" data-undo={id} aria-label={cartCopy.undoLabel(title)} onClick={onUndo}>
        {cartCopy.undo}
      </button>
    </li>
  );
}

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
  /** what the bin and "Zet terug" did, for a screen reader */
  const [said, setSaid] = useState('');

  if (open !== prevOpen) {
    setPrevOpen(open);
    setClosing(!open);
  }
  const shown = open || closing;

  // the slide-out ends: unmount (immediately with reduced motion); what was taken out can no longer be put back
  useEffect(() => {
    if (!closing) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(
      () => {
        setClosing(false);
        setSaid('');
        cart.forget();
      },
      reduce ? 0 : 450,
    );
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
  }, [shown, c.state]);

  // The bin that had the focus is gone. A key press moves on to "Zet terug", which then waits for as long as it has the
  // focus; after a click or a tap the bin that comes next is focused, so the offer passes by itself.
  const remove = (e: MouseEvent<HTMLButtonElement>, key: string, title: string) => {
    const bins = () => Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[data-remove]') ?? []);
    const at = bins().indexOf(e.currentTarget);
    const byKey = e.detail === 0;
    cart.remove(key);
    setSaid(cartCopy.removedSaid(title));
    requestAnimationFrame(() => {
      const left = bins();
      const undo = byKey ? panelRef.current?.querySelector<HTMLElement>(`[data-undo="${key}"]`) : null;
      if (undo) undo.focus();
      else (left[Math.min(at, left.length - 1)] ?? closeRef.current)?.focus({ preventScroll: true });
    });
  };
  const undo = (key: string, title: string) => {
    cart.restore(key);
    setSaid(cartCopy.undoSaid(title));
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>(`[data-remove="${key}"]`)?.focus());
  };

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

  const row = (key: string, title: string, sub: string, qty: number, amount: number, unit: string) => (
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
          onChange={n => cart.setQty(key, n)}
          groupLabel={cartCopy.qtyGroup(title)}
          lessLabel={cartCopy.less(unit)}
          moreLabel={cartCopy.more(unit)}
        />
        <button type="button" className={s.remove} title={cartCopy.removeTitle} aria-label={cartCopy.remove(title)} data-remove={key} onClick={e => remove(e, key, title)}>
          <TrashIcon size={20} />
        </button>
      </div>
    </li>
  );
  const removed = (key: string, title: string) => <Removed key={key} id={key} title={title} onUndo={() => undo(key, title)} />;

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

        {c.empty && !c.undoable ? null : (
          <div className={s.filled}>
            <ul
              ref={listRef}
              className={[s.list, fade > 0.5 ? s.more : ''].join(' ')}
              style={{ ['--f' as string]: `${fade}px` }}
              aria-label={cartCopy.listLabel}
            >
              {c.rows.map(l => {
                const title = `${l.name} ${sizeText(l.sizeLabel)}`;
                return l.removed ? removed(lineKey(l), title) : row(lineKey(l), title, `${euro(l.price)} ${cartCopy.perPlant}`, l.qty, l.amount, 'plant');
              })}
              {c.bags ? row(BAGS, substrate.name, `${substrate.bagLong}, ${euro(c.bagPrice)} per zak`, c.bags, c.bagsAmount, 'zak') : null}
              {c.state.removedBags ? removed(BAGS, substrate.name) : null}
            </ul>
            {c.empty ? null : (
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
            )}
          </div>
        )}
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
        ) : null}
        <p className="sr-only" role="status">
          {said}
        </p>
      </div>
    </div>
  );
}

