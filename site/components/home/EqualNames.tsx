'use client';
// Each card is a column of its own, so in one row the names are made as tall as the tallest (a two-line "Catawbiense
// Grandiflorum" beside a one-line "Nova Zembla") and the prices line up (mockup: tools/sd-rows.js).
import { useEffect, useRef, type ReactNode, type Ref } from 'react';

export function EqualNames({ list, className, children }: { /** the cards are the items of a list */ list?: boolean; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const even = () => {
      const names = Array.from(grid.querySelectorAll<HTMLElement>('[data-card-name]')).filter(h => h.offsetParent);
      names.forEach(h => (h.style.minHeight = ''));
      const rows = new Map<number, HTMLElement[]>();
      names.forEach(h => {
        const top = Math.round(h.getBoundingClientRect().top);
        rows.set(top, [...(rows.get(top) ?? []), h]);
      });
      rows.forEach(row => {
        if (row.length < 2) return;
        const max = Math.max(...row.map(h => h.getBoundingClientRect().height));
        row.forEach(h => (h.style.minHeight = `${max}px`));
      });
    };
    // once now, on every new width, and once the web fonts are in
    const watch = new ResizeObserver(even);
    watch.observe(grid);
    document.fonts.ready.then(even);
    return () => watch.disconnect();
  }, []);
  if (list)
    return (
      <ul ref={ref as Ref<HTMLUListElement>} className={className} role="list">
        {children}
      </ul>
    );
  return (
    <div ref={ref as Ref<HTMLDivElement>} className={className}>
      {children}
    </div>
  );
}
