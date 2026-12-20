// The page of the substrate, sold on its own (/substraat). Mockup: mockup-v3/block-mockups/waarom-kweker/substraat.html.
// Texts: content/pages/substraat.ts; the name, price and photo: content/varieties.ts (substrate).
import type { Metadata } from 'next';
import { OtherVarieties } from '@/components/OtherVarieties';
import { Substraat } from '@/components/substraat/Substraat';
import { meta, others } from '@/content/pages/substraat';

export const metadata: Metadata = { title: meta.title, description: meta.description };

export default function SubstraatPage() {
  return (
    <>
      <Substraat />
      <OtherVarieties id="onze-rhododendrons" title={others.title} />
    </>
  );
}
