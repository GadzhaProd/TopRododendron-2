// "Goed om te weten.": what holds for every variety, once.
import { info as copy } from '@/content/pages/assortiment';
import { Rows } from '../soort/Rows';
import s from './Info.module.css';

export function Info() {
  return (
    <section id="weten" className={s.info} aria-labelledby="h-pi">
      <div className="frame">
        <h2 id="h-pi" className="t-headline">
          {copy.title}
        </h2>
        <p className={['t-lead', 'ink-2', s.lead].join(' ')}>{copy.lead}</p>
        <Rows columns className={s.facts} rows={copy.rows} />
      </div>
    </section>
  );
}
