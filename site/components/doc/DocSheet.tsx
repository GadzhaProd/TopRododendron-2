// The body of a document page: the contents beside one calm sheet of paper from 1100 px, folded above it on smaller
// screens (Plantgids; voorwaarden and privacy share it). Mockup: section.lg-body (tools/legal.css).
//   DocSheet    the grid: DocToc and the sheet
//   DocArticle  one article: the title and the text in one reading column; from 720 px beside a margin with its number
//               (`mark`: "Artikel 8", "8", "Bijlage") or its season. On the phone nothing stands above a title: the number
//               is part of it ("8. Aangroeigarantie"), the season follows under it. `back`: the words of the link back to
//               the contents after it, below 1100 px
//               `seasons`: the labels are months and seasons and get a wider margin column (Plantgids)
//   docStyles   the classes of the prose inside an article (bulleted list, a form to fill in) and of the closing line
//               and the small line at the foot of the sheet
import type { ReactNode } from 'react';
import { Card } from '../Card';
import { DocToc, ToContents, type TocItem } from './DocToc';
import s from './DocSheet.module.css';

export const docStyles = { list: s.list, end: s.end, foot: s.foot, form: s.form, formNote: s.formNote } as const;

type Props = { id?: string; label: string; contentsTitle: string; items: TocItem[]; seasons?: boolean; children: ReactNode };

export function DocSheet({ id = 'tekst', label, contentsTitle, items, seasons = false, children }: Props) {
  return (
    <section id={id} className={[s.body, seasons ? s.seasons : ''].join(' ').trim()} aria-label={label}>
      <div className={['frame', s.grid].join(' ')}>
        <DocToc title={contentsTitle} items={items} />
        <Card tone="sheet" as="article" className={s.sheet}>
          {children}
        </Card>
      </div>
    </section>
  );
}

type Mark = { word?: string; n?: number };
type ArticleProps = { id: string; mark?: Mark; season?: string; title: string; back?: string; children: ReactNode };

export function DocArticle({ id, mark, season, title, back, children }: ArticleProps) {
  return (
    <section id={id} className={s.art} aria-labelledby={`h-${id}`}>
      <h2 id={`h-${id}`} className={['t-title', s.heading].join(' ')}>
        {mark ? (
          <>
            {mark.n === undefined ? (
              <span className={[s.mark, s.wordOnly].join(' ')}>{mark.word}</span>
            ) : (
              <span className={s.mark}>
                {mark.word ? <span className={s.word}>{mark.word} </span> : null}
                {mark.n}
              </span>
            )}{' '}
          </>
        ) : null}
        <span className={s.title}>{title}</span>
        {season ? <span className={s.season}>{season.replace(/–/g, '\u2060–\u2060')}</span> : null}
      </h2>
      <div className={s.text}>{children}</div>
      {back ? <ToContents className={s.back}>{back}</ToContents> : null}
    </section>
  );
}
