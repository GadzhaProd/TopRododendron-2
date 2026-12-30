// The wholesale page, for professionals. Mockup: mockup-v3/block-mockups/waarom-kweker/groothandel.html.
// Texts: content/pages/groothandel.ts.
import type { Metadata } from 'next';
import { Bar } from '@/components/groothandel/Bar';
import { Faq } from '@/components/groothandel/Faq';
import { Head } from '@/components/groothandel/Head';
import { Get, Steps } from '@/components/groothandel/Info';
import { Quote } from '@/components/groothandel/Quote';
import { Sorts } from '@/components/groothandel/Sorts';
import { meta } from '@/content/pages/groothandel';
import { routes } from '@/content/site';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta(routes.groothandel, meta);

export default function GroothandelPage() {
  return (
    <>
      <Head />
      <Get />
      <Steps />
      <Sorts />
      <Faq />
      <Quote />
      <Bar />
    </>
  );
}
