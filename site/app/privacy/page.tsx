// The privacy statement. Mockup: mockup-v3/block-mockups/waarom-kweker/privacy.html. Texts: content/pages/privacy.ts.
// CONCEPT until the owner approves the text (the version line says so).
import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { articles, foot, head, meta } from '@/content/pages/privacy';
import { bodyLabel, contentsTitle } from '@/content/pages/voorwaarden';
import { routes } from '@/content/site';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta(routes.privacy, meta);

export default function PrivacyPage() {
  return <LegalPage head={head} bodyLabel={bodyLabel} contentsTitle={contentsTitle} articles={articles} foot={foot} />;
}
