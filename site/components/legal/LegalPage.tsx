// A legal page (voorwaarden, privacy): the head with the version, the contents and one calm sheet of articles, the model
// form as an appendix where there is one, and the small line at the foot. Mockup: tools/build_legal.py. The sheet
// itself is the shared document (components/doc), the same as on the Plantgids.
import { DocHead } from '../doc/DocHead';
import { DocArticle, DocSheet, docStyles } from '../doc/DocSheet';
import { RichText, type Rich } from '../doc/RichText';

export type Block = Rich | { list: Rich[] };
export type LegalArticle = { id: string; title: string; blocks: Block[] };
export type Appendix = { id: string; label: string; title: string; intro: string; lines: readonly string[]; note: string };

function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) =>
    typeof block === 'object' && !Array.isArray(block) ? (
      <ul key={i} className={docStyles.list}>
        {block.list.map((item, k) => (
          <li key={k}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    ) : (
      <p key={i}>
        <RichText text={block} />
      </p>
    ),
  );
}

type Props = {
  head: { crumb: string; title: string; lead: string; version: string };
  bodyLabel: string;
  contentsTitle: string;
  /** the word before the number in the margin ("Artikel"); none: the number alone */
  articleLabel?: string;
  articles: LegalArticle[];
  appendix?: Appendix;
  foot: string;
};

export function LegalPage({ head, bodyLabel, contentsTitle, articleLabel, articles, appendix, foot }: Props) {
  return (
    <>
      <DocHead crumb={head.crumb} title={head.title} lead={head.lead} version={head.version} />
      <DocSheet label={bodyLabel} contentsTitle={contentsTitle} items={articles.map(({ id, title }) => ({ id, title }))}>
        {articles.map((article, i) => (
          <DocArticle
            key={article.id}
            id={article.id}
            label={articleLabel ? `${articleLabel} ${i + 1}` : String(i + 1)}
            title={article.title}
          >
            <Blocks blocks={article.blocks} />
          </DocArticle>
        ))}
        {appendix ? (
          <DocArticle id={appendix.id} label={appendix.label} title={appendix.title}>
            <p>{appendix.intro}</p>
            <div className={docStyles.form}>
              {appendix.lines.map(line => (
                <p key={line}>{line}</p>
              ))}
              <p className={docStyles.formNote}>{appendix.note}</p>
            </div>
          </DocArticle>
        ) : null}
        <p className={docStyles.foot}>{foot}</p>
      </DocSheet>
    </>
  );
}
