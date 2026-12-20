// "Waarom wij" (variant K): the heading, three reasons on hairlines and the facts card in the field wash.
import { why as copy } from '@/content/pages/home';
import { Card } from '../Card';
import s from './Why.module.css';

export function Why() {
  return (
    <section id="waarom" className={s.why} aria-labelledby="h-waarom">
      <div className="frame">
        <div className={s.grid}>
          <h2 id="h-waarom" className={['t-headline', s.title].join(' ')}>
            {copy.title[0]} <span className={s.second}>{copy.title[1]}</span>
          </h2>
          <ol className={s.list}>
            {copy.reasons.map(r => (
              <li key={r.title}>
                <h3 className="t-figure">{r.title}</h3>
                <p>
                  {r.text}
                  {r.tail ? (
                    <>
                      {' '}
                      <span className="nowrap">{r.tail}</span>
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ol>
          <Card className={s.card}>
            <span className={s.grain} aria-hidden="true" />
            <ul className={s.facts} aria-label={copy.factsLabel}>
              {copy.facts.map(f => (
                <li key={f.figure}>
                  <b>{f.figure}</b>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
