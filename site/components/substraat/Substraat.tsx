// The top of the substrate page: breadcrumb, the photo, the name and the price per bag, the order, pick-up and use,
// and "Over tuinturf" with its facts. Mockup: div.so.sb of substraat.html (tools/build_substraat.py, tools/soort.css,
// tools/substraat.css).
import Image from 'next/image';
import { about, crumb, head, info, photo } from '@/content/pages/substraat';
import { substrate } from '@/content/varieties';
import { euro } from '@/lib/format';
import { Breadcrumb } from '../Breadcrumb';
import { Rows } from '../soort/Rows';
import { BagOrder } from './BagOrder';
import s from './Substraat.module.css';

export function Substraat() {
  return (
    <div id="substraat">
      <div className={['frame', s.in].join(' ')}>
        <Breadcrumb trail={[crumb]} current={substrate.name} />
        <div className={s.grid}>
          <div className={s.pics} role="group" aria-label={photo.groupLabel}>
            <figure className={s.photo}>
              <Image src={substrate.photo.src} alt={photo.alt} fill sizes="(min-width: 861px) 48vw, 94vw" priority />
            </figure>
          </div>
          <div className={s.info}>
            <h1 className="t-display">{substrate.name}</h1>
            <p className={s.lead}>{head.lead}</p>
            <p className={s.price}>
              <b className="t-figure">{euro(substrate.price)}</b>
              <span>{head.perBag}</span>
            </p>
            <BagOrder />
          </div>
          <div className={s.delivery}>
            <h2 className="sr-only">{info.title}</h2>
            <Rows rows={info.rows} />
          </div>
          <section className={s.over} aria-labelledby="h-over">
            <div>
              <h2 id="h-over" className="sr-only">
                {about.title}
              </h2>
              <p className={s.about}>{about.text}</p>
            </div>
            <div>
              <h3 className="sr-only">{about.factsTitle}</h3>
              <Rows className={s.kenmerken} rows={about.rows} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
