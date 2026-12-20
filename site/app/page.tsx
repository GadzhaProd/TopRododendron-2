// Homepage. Mockup: mockup-v3/block-mockups/waarom-kweker/index.html. Texts: content/pages/home.ts.
// The title and description come from the root layout.
import { AnchorScroll } from '@/components/home/AnchorScroll';
import { Assortment } from '@/components/home/Assortment';
import { Calculator } from '@/components/home/Calculator';
import { Faq } from '@/components/home/Faq';
import { Founder } from '@/components/home/Founder';
import { Hero } from '@/components/home/Hero';
import { Planting } from '@/components/home/Planting';
import { Steps } from '@/components/home/Steps';
import { Why } from '@/components/home/Why';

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
    </>
  );
}
