// The seven varieties on the homepage's garden field, without prices (the lot price is in the quote), then the large
// sizes and the way to all sizes and prices. Mockup: .ghd-sd.
import { sorts as copy } from '@/content/pages/groothandel';
import { varieties } from '@/content/varieties';
import { Button } from '../Button';
import sd from '../home/Assortment.module.css';
import { EqualNames } from '../home/EqualNames';
import { VarietyCard } from '../VarietyCard';
import s from './Sorts.module.css';

const SIZES = '(min-width: 1600px) 180px, (min-width: 1100px) 13vw, (min-width: 720px) 23vw, (min-width: 600px) 30vw, (min-resolution: 2.5dppx) 31vw, 46vw';

export function Sorts() {
  return (
    <section className={[sd.sd, s.sorts].join(' ')} aria-labelledby="h-var">
      <div className={['frame', sd.in, s.in].join(' ')}>
        <div className={sd.head}>
          <h2 id="h-var" className={['t-headline', s.title].join(' ')}>
            <span>{copy.title[0]}</span> <span>{copy.title[1]}</span>
          </h2>
          <p className={['t-lead', sd.lead].join(' ')}>{copy.lead}</p>
        </div>

        <EqualNames className={[sd.grid, s.grid].join(' ')}>
          {varieties.map(v => (
            <VarietyCard
              key={v.slug}
              variety={v}
              imageSizes={SIZES}
              sizeRange={copy.range(v.range.min, v.range.max)}
              className={s.card}
            />
          ))}
          <div className={[sd.field, s.field].join(' ')} aria-hidden="true">
            <span className={sd.wash} />
            <span className={sd.grain} />
          </div>
        </EqualNames>

        <div className={s.large}>
          <h3 className="t-small">{copy.large.title}</h3>
          <p>{copy.large.text}</p>
          <Button href={copy.more.href} variant="outline" className={s.more}>
            {copy.more.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
