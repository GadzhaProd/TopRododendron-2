// The guarantee page. Mockup: mockup-v3/block-mockups/waarom-kweker/garantie.html. Texts: content/pages/garantie.ts.
// The pdf behind "Alle voorwaarden als pdf" (public/aangroeigarantie.pdf) is built from this page by
// scripts/build-garantie-pdf.mjs.
import type { Metadata } from 'next';
import { Garantie } from '@/components/garantie/Garantie';
import { meta } from '@/content/pages/garantie';

export const metadata: Metadata = { title: meta.title, description: meta.description };

export default function GarantiePage() {
  return <Garantie />;
}
