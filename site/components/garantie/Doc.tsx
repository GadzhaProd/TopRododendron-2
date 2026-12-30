// The guarantee conditions as an official document (owner chose Fable's "Document", 21 Nov): a title and a subtitle closed
// by a double rule, eight articles with a small "Artikel n" in the margin (below 1100 px "n." begins the title), the issuer in one small line at the foot.
// Desktop only (from 861 px); on the phone the conditions are the pdf. The pdf is built from this very markup
// (scripts/build-garantie-pdf.mjs reads the data-pdf parts), so the page and the file never say different things.
// Mockup: DOC in tools/build_garantie4.py (div#voorwaarden.gt-stage).
import { doc } from '@/content/pages/garantie';
import { Card } from '../Card';
import { RichText } from '../doc/RichText';
import s from './Doc.module.css';

export function Doc() {
  return (
    <div id={doc.id} className={s.stage}>
      <div className={s.air} aria-hidden="true" />
      <Card tone="sheet" as="article" className={s.doc} aria-labelledby="h-doc" data-pdf="doc">
        <header className={s.top}>
          <h2 id="h-doc" className="t-headline" data-pdf="title">
            {doc.title}
          </h2>
          <p className={['t-lead', 'ink-2', s.sub].join(' ')} data-pdf="sub">
            {doc.sub}
          </p>
        </header>
        {doc.articles.map((article, i) => (
          <section key={article.title} className={s.art} aria-labelledby={`h-art${i + 1}`} data-pdf="art">
            <h3 id={`h-art${i + 1}`} className="t-title">
              <span className={s.an} data-pdf="an">
                <span className={s.word}>{doc.articleLabel} </span>
                {i + 1}
              </span>{' '}
              <span className={s.at} data-pdf="at">
                {article.title}
              </span>
            </h3>
            <div className={s.ab} data-pdf="ab">
              {article.body.map((block, k) =>
                typeof block === 'object' && !Array.isArray(block) ? (
                  <ol key={k} className={s.letters}>
                    {block.letters.map(item => (
                      <li key={item}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p key={k}>
                    <RichText text={block} />
                  </p>
                ),
              )}
            </div>
          </section>
        ))}
        <footer className={s.foot} data-pdf="foot">
          <p>
            <RichText text={doc.issuer} />
          </p>
        </footer>
      </Card>
    </div>
  );
}
