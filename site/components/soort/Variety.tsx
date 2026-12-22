// The top of the variety page: breadcrumb, photos, name and facts, the order, delivery, and "Over" with the plant's
// facts. Mockup: div.so of soort-*.html (tools/soort.py, the layout "nu"; tools/soort.css).
import Link from 'next/link';
import { Suspense } from 'react';
import { about, crumb, info } from '@/content/pages/soort';
import { sizeSlots, type Variety as VarietyData } from '@/content/varieties';
import { Breadcrumb } from '../Breadcrumb';
import { Facts } from './Facts';
import { Order, OrderFromAddress } from './Order';
import { Photos } from './Photos';
import { Rows } from './Rows';
import s from './Variety.module.css';

/** above the largest price class the size is on request */
const TOP = sizeSlots[sizeSlots.length - 1].max;

export function Variety({ variety: v }: { variety: VarietyData }) {
  return (
    <div id="soort">
      <div className={['frame', s.in].join(' ')}>
        <Breadcrumb trail={[crumb]} current={v.name} />
        <div className={[s.two, s.grid].join(' ')}>
          <Photos variety={v} className={s.pics} />
          <div className={s.info}>
            <h1 className={['t-display', s.name].join(' ')}>{v.name}</h1>
            <Facts variety={v} />
            {/* the address is read in the browser; the static page shows the first size */}
            <Suspense fallback={<Order variety={v} />}>
              <OrderFromAddress variety={v} />
            </Suspense>
          </div>
          <div className={s.delivery}>
            <h2 className="sr-only">{info.title}</h2>
            <Rows rows={info.rows(v, TOP)} />
          </div>
          <section className={[s.over, s.words].join(' ')} aria-labelledby="h-over">
            <div>
              <h2 id="h-over" className="sr-only">
                {about.title}
              </h2>
              <p className={s.about}>{v.about}</p>
            </div>
            <div>
              <h3 className="sr-only">{about.factsTitle}</h3>
              <Rows className={s.kenmerken} rows={about.rows(v)} />
              <p className={s.links}>
                {about.links.map(l => (
                  <span key={l.href}>
                    {l.question} <Link href={l.href}>{l.label}</Link>
                  </span>
                ))}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
