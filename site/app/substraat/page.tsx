// The page of the substrate, sold on its own (/substraat). Mockup: mockup-v3/block-mockups/waarom-kweker/substraat.html.
// Texts: content/pages/substraat.ts; the name, price and photo: content/varieties.ts (substrate).
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { OtherVarieties } from '@/components/OtherVarieties';
import { Substraat } from '@/components/substraat/Substraat';
import { meta, others } from '@/content/pages/substraat';
import { routes } from '@/content/site';
import { pageMeta } from '@/lib/page-meta';
import { substrateData } from '@/lib/structured-data';

export const metadata: Metadata = pageMeta(routes.substraat, meta);

export default function SubstraatPage() {
  return (
    <>
      <Substraat />
      <OtherVarieties id="onze-rhododendrons" title={others.title} />
      <JsonLd data={substrateData(meta.description)} />
    </>
  );
}
