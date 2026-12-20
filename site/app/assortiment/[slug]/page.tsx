// The page of a variety, one static page each. Mockup: mockup-v3/block-mockups/waarom-kweker/soort-<slug>.html.
// Texts: content/pages/soort.ts; the variety's facts, prices and photos: content/varieties.ts.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { OtherVarieties } from '@/components/OtherVarieties';
import { Variety } from '@/components/soort/Variety';
import { meta, others } from '@/content/pages/soort';
import { varieties, varietyBySlug } from '@/content/varieties';

export const dynamicParams = false;

export function generateStaticParams() {
  return varieties.map(v => ({ slug: v.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const variety = varietyBySlug((await params).slug);
  if (!variety) return {};
  return { title: meta.title(variety.name), description: meta.description(variety) };
}

export default async function VarietyPage({ params }: Props) {
  const variety = varietyBySlug((await params).slug);
  if (!variety) notFound();
  return (
    <>
      <Variety variety={variety} />
      <OtherVarieties id="andere-soorten" title={others.title} except={variety.slug} />
    </>
  );
}
