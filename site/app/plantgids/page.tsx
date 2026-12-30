// The Plantgids, behind "Advies". Mockup: mockup-v3/block-mockups/waarom-kweker/plantgids.html. Texts:
// content/pages/plantgids.ts. The calm sheet with its contents list is shared with the legal pages (components/doc).
import type { Metadata } from 'next';
import { DocHead } from '@/components/doc/DocHead';
import { DocArticle, DocSheet, docStyles } from '@/components/doc/DocSheet';
import { RichText } from '@/components/doc/RichText';
import { Blocks } from '@/components/plantgids/Blocks';
import { articles, bodyLabel, contentsBack, contentsTitle, end, head, meta } from '@/content/pages/plantgids';
import { routes } from '@/content/site';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta(routes.plantgids, meta);

const contents = articles.map(({ id, title }) => ({ id, title }));

export default function PlantgidsPage() {
  return (
    <>
      <DocHead crumb={head.crumb} title={head.title} lead={head.lead} />
      <DocSheet label={bodyLabel} contentsTitle={contentsTitle} items={contents} seasons>
        {articles.map(article => (
          <DocArticle key={article.id} id={article.id} title={article.title} season={article.when} back={contentsBack}>
            <Blocks blocks={article.blocks} />
          </DocArticle>
        ))}
        <div className={docStyles.end}>
          <p>
            <RichText text={end} />
          </p>
        </div>
      </DocSheet>
    </>
  );
}
