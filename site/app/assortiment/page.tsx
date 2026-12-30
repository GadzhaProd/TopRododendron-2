// Catalogue ("Planten"): all varieties, sizes and prices. Mockup: mockup-v3/block-mockups/waarom-kweker/assortiment.html.
// Texts: content/pages/assortiment.ts.
import type { Metadata } from 'next';
import { Close } from '@/components/assortiment/Close';
import { Head } from '@/components/assortiment/Head';
import { Info } from '@/components/assortiment/Info';
import { PriceList } from '@/components/assortiment/PriceList';
import { meta } from '@/content/pages/assortiment';
import { routes } from '@/content/site';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta(routes.assortiment, meta);

export default function AssortimentPage() {
  return (
    <>
      <Head />
      <PriceList />
      <Info />
      <Close />
    </>
  );
}
