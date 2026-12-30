// Homepage. Mockup: mockup-v3/block-mockups/waarom-kweker/index.html. Texts: content/pages/home.ts.
// The title and description come from the root layout, the address from here (the layout's would go to every page).
import type { Metadata } from 'next';
import { AnchorScroll } from '@/components/home/AnchorScroll';
import { Assortment } from '@/components/home/Assortment';
import { Calculator } from '@/components/home/Calculator';
import { Faq } from '@/components/home/Faq';
import { Founder } from '@/components/home/Founder';
import { Hero } from '@/components/home/Hero';
import { Planting } from '@/components/home/Planting';
import { Steps } from '@/components/home/Steps';
import { Why } from '@/components/home/Why';
import { JsonLd } from '@/components/JsonLd';
import { routes } from '@/content/site';
import { absoluteUrl, shared } from '@/lib/page-meta';
import { nurseryData } from '@/lib/structured-data';

export const metadata: Metadata = { alternates: { canonical: absoluteUrl(routes.home) }, openGraph: shared(routes.home) };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Why />
      <Assortment />
      <Planting />
      <Calculator />
      <Founder />
      <Steps />
      <Faq />
      <AnchorScroll />
      <JsonLd data={nurseryData()} />
    </>
  );
}
