'use client';
// The phone and tablet bar (below 1100 px): shown once the head's button has left the screen, gone from the form card
// on (the footer follows it). Mockup: .ghd-bar.
import { useEffect, useState } from 'react';
import { formId, head } from '@/content/pages/groothandel';
import { Button } from '../Button';
import s from './Bar.module.css';

export function Bar() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const cta = document.querySelector('[data-gh-cta]');
      const card = document.querySelector<HTMLElement>('[data-gh-card]');
      if (!cta || !card) return;
      setOn(cta.getBoundingClientRect().bottom < 64 && card.getBoundingClientRect().top > window.innerHeight + 8 && !card.dataset.sent);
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
  }, []);

  return (
    <div className={[s.bar, on ? s.on : ''].join(' ')} data-sticky>
      <Button href={`#${formId}`} className={s.button}>
        {head.cta}
      </Button>
    </div>
  );
}
