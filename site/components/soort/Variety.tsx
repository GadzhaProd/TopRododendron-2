// The top of the variety page: breadcrumb, the photos, and beside them the name, the plant in two lines, the order and
// the description; under both the card with delivery, guarantee and the plant's needs, and three quiet lines.
// Approved by the owner on 27 Dec (DESIGN.md, Variety page).
import { Suspense } from 'react';
import { about, crumb, facts, info } from '@/content/pages/soort';
import type { Variety as VarietyData } from '@/content/varieties';
import { Breadcrumb } from '../Breadcrumb';
import { CardLinks, InfoCard } from './InfoCard';
import { Order, OrderFromAddress } from './Order';
import { Photos } from './Photos';
import { Sentences } from './Sentences';
import s from './Variety.module.css';

export function Variety({ variety: v }: { variety: VarietyData }) {
  return (
    <div id="soort">
      <div className={['frame', s.in].join(' ')}>
        <Breadcrumb trail={[crumb]} current={v.name} />
        <div className={s.two}>
          <Photos variety={v} />
          <div className={s.info}>
            <h1 className={['t-display', s.name].join(' ')}>{v.name}</h1>
            <Sentences className={s.facts} of={facts(v)} />
            {/* the address is read in the browser; the static page shows the first size */}
            <Suspense fallback={<Order variety={v} />}>
              <OrderFromAddress variety={v} />
            </Suspense>
            <p className={s.about}>{v.about}</p>
          </div>
        </div>
        <InfoCard ground={v.ground ?? v.glow} cutout={v.cutout} voice={info} quiet={{ title: about.title, sentences: about.sentences(v) }} />
        <CardLinks lines={about.links} />
      </div>
    </div>
  );
}
