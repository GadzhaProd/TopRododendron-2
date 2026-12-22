// A calm list on hairlines: a term and its value (the delivery facts and the plant's facts; `columns`: the six facts of
// assortiment and Groothandel over the whole width). Mockup: .so-ken, .pa-info.
import Link from 'next/link';
import { Fragment } from 'react';
import type { Row, ValuePart } from '@/content/pages/soort';
import s from './Rows.module.css';

function Part({ part }: { part: ValuePart }) {
  if (typeof part === 'string') return part;
  if ('keep' in part)
    return (
      <span className="nowrap">
        {part.keep.map((p, i) => (
          <Part key={i} part={p} />
        ))}
      </span>
    );
  if (part.external || part.href.startsWith('tel:'))
    return (
      <a href={part.href} {...(part.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {part.text}
      </a>
    );
  return <Link href={part.href}>{part.text}</Link>;
}

export function Rows({ rows, columns = false, className }: { rows: Row[]; columns?: boolean; className?: string }) {
  return (
    <dl className={[s.rows, columns ? s.columns : '', className ?? ''].join(' ')}>
      {rows.map(row => (
        // a row with an id is led to from another page: it can take the focus there
        <div key={row.term} id={row.id} tabIndex={row.id ? -1 : undefined}>
          <dt>{row.term}</dt>
          <dd>
            {row.value.map((part, i) => (
              <Fragment key={i}>
                <Part part={part} />
              </Fragment>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
