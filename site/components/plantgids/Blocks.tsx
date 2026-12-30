// The blocks of an article of the Plantgids: paragraphs, a small heading, a list, numbered steps, a note, the calendar,
// a table and the photo. Mockup: tools/build_plantgids.py (block).
import Image from 'next/image';
import type { Block, Figure, Table } from '@/content/pages/plantgids';
import { docStyles } from '../doc/DocSheet';
import { RichText } from '../doc/RichText';
import s from './Blocks.module.css';
import { Calendar } from './Calendar';

/* The roles are written out: on the phone a stacked table is laid out as blocks, which would otherwise drop them. */
function DataTable({ table }: { table: Table }) {
  return (
    <div className={s.tableWrap}>
      <table className={[s.table, table.stacked ? s.stacked : ''].join(' ')} role="table">
        {table.columns ? (
          <colgroup>
            {table.columns.map((width, i) => (
              <col key={i} style={{ width }} />
            ))}
          </colgroup>
        ) : null}
        <thead role="rowgroup">
          <tr role="row">
            {table.head.map(h => (
              <th key={h} scope="col" role="columnheader">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {table.rows.map((row, i) => (
            <tr key={i} role="row">
              {row.map((cell, k) => (
                <td key={k} role="cell" data-l={table.stacked && k > 0 ? table.head[k] : undefined}>
                  <RichText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* The photo in the house card: the field wash and its grain. */
function Photo({ figure }: { figure: Figure }) {
  return (
    <figure className={s.figure}>
      <Image
        src={figure.photo.src}
        width={figure.photo.width}
        height={figure.photo.height}
        alt={figure.photo.alt}
        sizes="(min-width: 600px) 332px, 80vw"
      />
      <figcaption>
        <b>{figure.title}</b> {figure.place}
      </figcaption>
      <span className={s.grain} aria-hidden="true" />
    </figure>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case 'sub':
      return <h3 className={s.sub}>{block.text}</h3>;
    case 'list':
      return (
        <ul className={docStyles.list}>
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'steps':
      return (
        <ol className={s.steps}>
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case 'note':
      return (
        <p className={s.note}>
          <RichText text={block.text} />
        </p>
      );
    case 'calendar':
      return <Calendar />;
    case 'table':
      return <DataTable table={block.table} />;
    case 'figure':
      return <Photo figure={block.figure} />;
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className={s.blocks}>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </div>
  );
}
