'use client';
// The phone's small buy bar (variety and substrate pages, below 861 px): the total, one line about the choice and the
// cart button. On show once the page's real button ([anchor]) has gone up out of view, until the footer comes up to it
// (owner, 4 Dec: "в подвале она не нужна"). Mockup: .so-bar (tools/soort.css, tools/soort.js).
import { useEffect, useState, type RefObject } from 'react';
import { Button } from './Button';
import s from './BuyBar.module.css';

export function BuyBar({
  anchor,
  total,
  line,
  action,
  onAction,
}: {
  anchor: RefObject<HTMLElement | null>;
  total: string;
  line: string;
  /** the button's words (they change to the answer for a moment) */
  action: string;
  onAction: () => void;
}) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const real = anchor.current;
      const foot = document.querySelector('footer');
      if (real) setOn(real.getBoundingClientRect().bottom < 0 && (!foot || foot.getBoundingClientRect().top > window.innerHeight - 80));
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

  return (
    <div className={[s.bar, on ? s.on : ''].join(' ')} data-sticky>
      <span className={s.sum}>
        <b>{total}</b>
        <i>{line}</i>
      </span>
      <Button variant="compact" className={s.add} onClick={onAction}>
        {action}
      </Button>
    </div>
  );
}
