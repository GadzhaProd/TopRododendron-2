'use client';
// The phone's small buy bar (variety and substrate pages, below 861 px), until the footer comes up to it (owner, 4 Dec:
// "в подвале она не нужна"). Mockup: .so-bar (tools/soort.css, tools/soort.js). Its one wine button is the next step:
//   - the page's real button ([anchor]) has gone up out of view: the total, one line about the choice and "In winkelwagen",
//     with the cart as a small round button beside it when something is in it;
//   - the choice as it stands has gone into the cart: the cart's total, what is in it and "Bekijk winkelwagen". After an
//     order on this page it shows at once, wherever it leaves the page's real button free.
// A cart filled on another page does not bring it over the first screen.
import { useEffect, useRef, useState, type RefObject } from 'react';
import { addCopy, cartCopy } from '@/content/shop';
import { largerSizesId } from '@/content/site';
import { cartDrawer, useCart } from '@/lib/cart';
import { euro } from '@/lib/format';
import { Button } from './Button';
import { CartIcon } from './icons';
import s from './BuyBar.module.css';

/** the air between the bar and the page's real button */
const AIR = 8;

export function BuyBar({
  anchor,
  total,
  line,
  answering,
  ordered,
  done,
  onAdd,
}: {
  anchor: RefObject<HTMLElement | null>;
  total: string;
  line: string;
  /** a moment after a tap on the bar's own button: its words are the answer */
  answering: boolean;
  /** something went into the cart from this page */
  ordered: boolean;
  /** the choice as it stands is in the cart already */
  done: boolean;
  onAdd: () => void;
}) {
  const bar = useRef<HTMLDivElement>(null);
  /** the page's real button: gone up, clear of the bar, or where the bar would lie over it */
  const [real, setReal] = useState<'past' | 'clear' | 'covered'>('covered');
  const [atFoot, setAtFoot] = useState(false);
  const c = useCart();

  useEffect(() => {
    let frame = 0;
    // who comes for the larger sizes lands below the order and has not seen it: no bar with a small size and its price,
    // until the order's own button has been on the screen
    let unseen = window.location.hash === `#${largerSizesId}`;
    let landed = false;
    const update = () => {
      frame = 0;
      if (!anchor.current || !bar.current) return;
      const box = anchor.current.getBoundingClientRect();
      const past = box.bottom < 0;
      if (past) landed = true;
      else if (landed) unseen = false;
      const top = window.innerHeight - (parseFloat(getComputedStyle(bar.current).bottom) || 0) - bar.current.offsetHeight;
      setReal(past && !unseen ? 'past' : !past && (box.bottom <= top - AIR || box.top >= window.innerHeight) ? 'clear' : 'covered');
      const foot = document.querySelector('footer');
      setAtFoot(!!foot && foot.getBoundingClientRect().top <= window.innerHeight - 80);
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    ask();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [anchor]);

  const here = ordered && !c.empty;
  const on = !atFoot && (real === 'past' || (real === 'clear' && here));
  // beside the real button the bar has nothing to add but the cart
  const toCart = here && !answering && (real !== 'past' || done);
  const badge = c.count > 99 ? '99+' : String(c.count);
  const words = [c.plants ? cartCopy.plants(c.plants) : '', c.bags ? (c.plants ? cartCopy.bagsShort : cartCopy.bags)(c.bags) : ''].filter(Boolean).join(', ');

  return (
    <div ref={bar} className={[s.bar, on ? s.on : ''].join(' ')} data-sticky>
      <span className={s.sum}>
        <b>{toCart ? euro(c.total) : total}</b>
        <i>{toCart ? words : line}</i>
      </span>
      {c.empty || toCart || answering ? null : (
        // the visible number is part of the name (WCAG 2.5.3), as in the header
        <button
          type="button"
          className={s.cart}
          aria-haspopup="dialog"
          aria-controls="winkelwagen"
          aria-label={`${cartCopy.view}, ${(c.plants && c.bags) || c.count > 99 ? `${badge}: ${words}` : words}`}
          onClick={e => cartDrawer.open(e.currentTarget)}
        >
          <CartIcon />
          <span>{badge}</span>
        </button>
      )}
      {/* one button in every state, so the focus stays on it when its words change */}
      <Button
        variant="compact"
        className={s.step}
        {...(toCart ? { 'aria-haspopup': 'dialog' as const, 'aria-controls': 'winkelwagen' } : {})}
        onClick={e => (toCart ? cartDrawer.open(e.currentTarget) : onAdd())}
      >
        {answering ? addCopy.added : toCart ? cartCopy.view : addCopy.add}
      </Button>
    </div>
  );
}
