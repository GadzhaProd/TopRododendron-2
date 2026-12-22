// The cancellation page: the head and the form in one column, the rules beside them from 1100 px (below, under them).
// Mockup: main.lg.an in annuleren.html. Texts: content/pages/annuleren.ts.
import { head } from '@/content/pages/annuleren';
import { Breadcrumb } from '../Breadcrumb';
import { RichText } from '../doc/RichText';
import { Cancel } from './Cancel';
import { How } from './How';
import s from './Annuleren.module.css';

export function Annuleren() {
  return (
    <section id="kop" aria-labelledby="h-kop" className={s.page}>
      <div className={['frame', s.grid].join(' ')}>
        <div className={s.intro}>
          <Breadcrumb className={s.crumb} current={head.crumb} />
          <h1 id="h-kop" className="t-page-title">
            {head.title}
          </h1>
          <p className={['t-lead', 'ink-2', s.lead].join(' ')}>
            <RichText text={head.lead} />
          </p>
        </div>
        <Cancel className={s.flow} />
        <How className={s.how} />
      </div>
    </section>
  );
}
