// "U koopt bij de kweker zelf." (six points) and "Van aanvraag tot levering, in vier stappen." (the house card of the
// homepage's steps).
import { get, steps } from '@/content/pages/groothandel';
import { Rows } from '../soort/Rows';
import s from './Info.module.css';

export function Get() {
  return (
    <section className={s.band} aria-labelledby="h-get">
      <div className="frame">
        <h2 id="h-get" className="t-headline">
          {get.title}
        </h2>
        <Rows columns className={s.get} rows={get.rows.map(row => ({ term: row.term, value: [row.text] }))} />
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className={s.band} aria-labelledby="h-st">
      <div className="frame">
        <h2 id="h-st" className="t-headline">
          {steps.title}
        </h2>
        <ol className={s.steps} role="list">
          {steps.items.map(item => (
            <li key={item.title}>
              <h3 className="t-title">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
