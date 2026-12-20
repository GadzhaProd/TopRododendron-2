// The confirmation of an order. Mockup: mockup-v3/block-mockups/waarom-kweker/bestellen-bedankt.html.
import type { Metadata } from 'next';
import { Thanks } from '@/components/bestellen/Thanks';
import { thanksMeta } from '@/content/pages/bestellen';

export const metadata: Metadata = { title: thanksMeta.title, description: thanksMeta.description, robots: { index: false, follow: false } };

export default function BedanktPage() {
  return <Thanks />;
}
