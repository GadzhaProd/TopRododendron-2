// The cancellation page ("Koop ongedaan maken", the withdrawal function). Mockup:
// mockup-v3/block-mockups/waarom-kweker/annuleren.html. Texts: content/pages/annuleren.ts. Nothing is sent.
import type { Metadata } from 'next';
import { Annuleren } from '@/components/annuleren/Annuleren';
import { meta } from '@/content/pages/annuleren';

export const metadata: Metadata = { title: meta.title, description: meta.description };

export default function AnnulerenPage() {
  return <Annuleren />;
}
