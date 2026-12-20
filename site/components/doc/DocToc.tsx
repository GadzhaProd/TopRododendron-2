'use client';
// The contents of a document, "Inhoud": below 1100 px folded behind its title, from 1100 px open beside the sheet and in
// view while reading, with the section being read marked (mockup: .lg-toc and the script of tools/build_plantgids.py).
// Both forms are in the page and CSS shows one, so it is right before any script runs and nothing jumps.
// The section being read is the last one whose top has passed 30 % of the screen; at the very end of the page, the last
// one in view.
import { useEffect, useState } from 'react';
import s from './DocToc.module.css';

export type TocItem = { id: string; title: string };

export function DocToc({ title, items }: { title: string; items: TocItem[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const spy = () => {
      frame = 0;
      const sections = items.map(item => document.getElementById(item.id));
      const line = window.innerHeight * 0.3;
      let current = 0;
      sections.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        const last = sections.findLastIndex(el => el !== null && el.getBoundingClientRect().top < window.innerHeight);
        current = Math.max(current, last);
      }
      setActive(current);
    };
    const later = () => {
      if (!frame) frame = requestAnimationFrame(spy);
    };
    window.addEventListener('scroll', later, { passive: true });
    window.addEventListener('resize', later);
    later();
    return () => {
      window.removeEventListener('scroll', later);
      window.removeEventListener('resize', later);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  const list = (onPick?: (link: HTMLAnchorElement) => void) => (
    <ol className={s.list}>
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={s.link}
            aria-current={i === active ? 'true' : undefined}
            onClick={onPick ? e => onPick(e.currentTarget) : undefined}
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className={s.toc}>
      <details className={s.folded}>
        <summary className={s.title}>{title}</summary>
        {/* close first: the browser then scrolls to the article with the list already gone */}
        <nav aria-label={title}>{list(link => link.closest('details')?.removeAttribute('open'))}</nav>
      </details>
      <nav className={s.beside} aria-label={title}>
        <p className={s.title}>{title}</p>
        {list()}
      </nav>
    </div>
  );
}
