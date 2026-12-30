// The page of a variety, one static page each. Mockup: mockup-v3/block-mockups/waarom-kweker/soort-<slug>.html.
// Texts: content/pages/soort.ts; the variety's facts, prices and photos: content/varieties.ts.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { OtherVarieties } from '@/components/OtherVarieties';
import { Variety } from '@/components/soort/Variety';
import { meta, others } from '@/content/pages/soort';
import { routes } from '@/content/site';
import { varieties, varietyBySlug } from '@/content/varieties';
import { pageMeta, varietyPicture } from '@/lib/page-meta';
import { varietyData } from '@/lib/structured-data';

export const dynamicParams = false;

export function generateStaticParams() {
  return varieties.map(v => ({ slug: v.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const variety = varietyBySlug((await params).slug);
  if (!variety) return {};
  return pageMeta(routes.variety(variety.slug), { title: meta.title(variety.name), description: meta.description(variety) }, varietyPicture(variety));
}

export default async function VarietyPage({ params }: Props) {
  const variety = varietyBySlug((await params).slug);
  if (!variety) notFound();
  return (
    <>
      <Variety variety={variety} />
      <OtherVarieties id="andere-soorten" title={others.title} except={variety.slug} />
      <JsonLd data={varietyData(variety)} />
    </>
  );
}
