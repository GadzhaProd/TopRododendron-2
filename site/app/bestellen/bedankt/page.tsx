// The confirmation of an order. Mockup: mockup-v3/block-mockups/waarom-kweker/bestellen-bedankt.html.
import type { Metadata } from 'next';
import { Thanks } from '@/components/bestellen/Thanks';
import { thanksMeta } from '@/content/pages/bestellen';
import { hiddenMeta } from '@/lib/page-meta';

export const metadata: Metadata = hiddenMeta(thanksMeta);

export default function BedanktPage() {
  return <Thanks />;
}
