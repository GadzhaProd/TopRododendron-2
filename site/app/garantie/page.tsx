// The guarantee page. Mockup: mockup-v3/block-mockups/waarom-kweker/garantie.html. Texts: content/pages/garantie.ts.
// The pdf behind "Alle voorwaarden als pdf" (public/aangroeigarantie.pdf) is built from this page by
// scripts/build-garantie-pdf.mjs.
import type { Metadata } from 'next';
import { Garantie } from '@/components/garantie/Garantie';
import { meta } from '@/content/pages/garantie';
import { routes } from '@/content/site';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta(routes.garantie, meta);

export default function GarantiePage() {
  return <Garantie />;
}
