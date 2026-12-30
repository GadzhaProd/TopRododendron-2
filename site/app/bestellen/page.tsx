// The checkout. Mockup: mockup-v3/block-mockups/waarom-kweker/bestellen.html. Texts: content/pages/bestellen.ts.
import type { Metadata } from 'next';
import { Checkout } from '@/components/bestellen/Checkout';
import { meta } from '@/content/pages/bestellen';
import { hiddenMeta } from '@/lib/page-meta';

export const metadata: Metadata = hiddenMeta(meta);

export default function BestellenPage() {
  return <Checkout />;
}
