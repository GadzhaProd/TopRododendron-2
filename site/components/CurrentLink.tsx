'use client';
// A link that marks itself as the page you are on (aria-current="page"), for the footer menus. Links to an anchor on a
// page (/#hoe) are never marked.

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function CurrentLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const path = usePathname();
  const canonical = (value: string) => (value.length > 1 ? value.replace(/\/$/, '') : value);
  const current = !href.includes('#') && canonical(href) === canonical(path);
  return (
    <Link href={href} className={className} aria-current={current ? 'page' : undefined}>
      {children}
    </Link>
  );
}
