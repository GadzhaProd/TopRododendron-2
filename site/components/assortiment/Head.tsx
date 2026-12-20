// The head of the catalogue: breadcrumb, H1 and one line.
import { head as copy } from '@/content/pages/assortiment';
import { Breadcrumb } from '../Breadcrumb';
import s from './Head.module.css';

export function Head() {
  return (
    <section id="kop" aria-labelledby="h-pa">
      <div className={['frame', s.in].join(' ')}>
        <Breadcrumb className={s.crumb} current={copy.crumb} />
        <h1 id="h-pa" className="t-display">
          {copy.title}
        </h1>
        <p className={['t-lead', 'ink-2', s.lead].join(' ')}>{copy.lead}</p>
      </div>
    </section>
  );
}
