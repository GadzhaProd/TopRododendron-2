// The body of a document page: the contents beside one calm sheet of paper from 1100 px, folded above it on smaller
// screens (Plantgids; voorwaarden and privacy share it). Mockup: section.lg-body (tools/legal.css).
//   DocSheet    the grid: DocToc and the sheet
//   DocArticle  one article: the label in the margin, the title and the text in one reading column; `back`: the words of
//               the link back to the contents after it, below 1100 px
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

type ArticleProps = { id: string; label: string; title: string; back?: string; children: ReactNode };

export function DocArticle({ id, label, title, back, children }: ArticleProps) {
  return (
    <section id={id} className={s.art} aria-labelledby={`h-${id}`}>
      <h2 id={`h-${id}`} className={s.heading}>
        <span className={s.label}>{label.replace(/–/g, '\u2060–\u2060')}</span>
        <span className={['t-title', s.title].join(' ')}>{title}</span>
      </h2>
      <div className={s.text}>{children}</div>
      {back ? <ToContents className={s.back}>{back}</ToContents> : null}
    </section>
  );
}
