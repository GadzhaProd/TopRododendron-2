// The top of the substrate page: breadcrumb, the photo, the name and the price per bag, the order, pick-up and use,
// and "Over tuinturf" with its facts. The layout is the variety page's (../soort/Variety.module.css). Mockup: div.so.sb
// of substraat.html (tools/build_substraat.py, tools/soort.css, tools/substraat.css).
import Image from 'next/image';
import { about, crumb, head, info, photo } from '@/content/pages/substraat';
import { substrate } from '@/content/varieties';
import { euro } from '@/lib/format';
import { Breadcrumb } from '../Breadcrumb';
import { Rows } from '../soort/Rows';
import layout from '../soort/Variety.module.css';
import { BagOrder } from './BagOrder';
import s from './Substraat.module.css';

export function Substraat() {
  return (
    <div id="substraat">
      <div className={['frame', layout.in].join(' ')}>
        <Breadcrumb className={layout.crumb} trail={[crumb]} current={substrate.name} />
        <div className={layout.grid}>
          <div className={[layout.pics, s.pics].join(' ')} role="group" aria-label={photo.groupLabel}>
            <figure className={s.photo}>
              <Image src={substrate.photo.src} alt={photo.alt} fill sizes="(min-width: 861px) 48vw, 94vw" priority />
            </figure>
          </div>
          <div className={layout.info}>
            <h1 className="t-display">{substrate.name}</h1>
            <p className={s.lead}>{head.lead}</p>
            <p className={s.price}>
              <b className="t-figure">{euro(substrate.price)}</b>
              <span>{head.perBag}</span>
            </p>
            <BagOrder />
          </div>
          <div className={layout.delivery}>
            <h2 className="sr-only">{info.title}</h2>
            <Rows rows={info.rows} />
          </div>
          <section className={layout.over} aria-labelledby="h-over">
            <div>
              <h2 id="h-over" className="sr-only">
                {about.title}
              </h2>
              <p className={layout.about}>{about.text}</p>
            </div>
            <div>
              <h3 className="sr-only">{about.factsTitle}</h3>
              <Rows className={layout.kenmerken} rows={about.rows} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
