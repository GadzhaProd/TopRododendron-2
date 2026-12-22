// The general terms. Mockup: mockup-v3/block-mockups/waarom-kweker/voorwaarden.html. Texts: content/pages/voorwaarden.ts.
// CONCEPT until the owner approves the text (the version line says so).
import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { appendix, articleLabel, articles, bodyLabel, contentsBack, contentsTitle, foot, head, meta } from '@/content/pages/voorwaarden';

export const metadata: Metadata = { title: meta.title, description: meta.description };

export default function VoorwaardenPage() {
  return (
    <LegalPage
      head={head}
      bodyLabel={bodyLabel}
      contentsTitle={contentsTitle}
      contentsBack={contentsBack}
      articleLabel={articleLabel}
      articles={articles}
      appendix={appendix}
      foot={foot}
    />
  );
}
