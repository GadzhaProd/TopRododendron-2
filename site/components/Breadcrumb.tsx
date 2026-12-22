// The breadcrumb above a page's H1 ("Home › Assortiment"), the same on every inner page of the mockup. The last item is
// the current page. Texts come from the page's content; the label and "Home" from content/site.ts.
import Link from 'next/link';
import { breadcrumb as copy, routes } from '@/content/site';
import s from './Breadcrumb.module.css';

export function Breadcrumb({ trail, current, className }: { trail?: { label: string; href: string }[]; current: string; className?: string }) {
  const items = [{ label: copy.home, href: routes.home }, ...(trail ?? [])];
  return (
    <nav className={[s.crumb, className ?? ''].join(' ')} aria-label={copy.label}>
      <ol className={s.list} role="list">
        {items.map(item => (
          <li key={item.href} className={s.item}>
            <Link className={s.link} href={item.href}>
              {item.label}
            </Link>
            <span aria-hidden="true">›</span>
          </li>
        ))}
        <li className={s.current}>
          <span aria-current="page">{current}</span>
        </li>
      </ol>
    </nav>
  );
}
