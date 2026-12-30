// The top of the substrate page: breadcrumb, the photo, and beside it the name, the price per bag, the order and why
// tuinturf; under both the card with pick-up, delivery, use and composition, and two quiet lines, as on a variety page
// (owner, 30 Dec; DESIGN.md, Substrate page).
import { about, crumb, head, info, photo } from '@/content/pages/substraat';
import { substrate } from '@/content/varieties';
import { euro } from '@/lib/format';
import { Breadcrumb } from '../Breadcrumb';
import { LeadPhoto } from '../LeadPhoto';
import { CardLinks, InfoCard } from '../soort/InfoCard';
import { BagOrder } from './BagOrder';
import s from './Substraat.module.css';

export function Substraat() {
  return (
    <div id="substraat">
      <div className={['frame', s.in].join(' ')}>
        <Breadcrumb trail={[crumb]} current={substrate.name} />
        <div className={s.two}>
          <figure className={s.photo}>
            <LeadPhoto src={substrate.photo.src} alt={photo.alt} sizes="(min-width: 861px) 48vw, (min-resolution: 2.5dppx) 64vw, 94vw" />
          </figure>
          <div className={s.info}>
            <h1 className="t-display">{substrate.name}</h1>
            <p className={['t-lead', s.lead].join(' ')}>{head.lead}</p>
            <p className={s.price}>
              <b className="t-figure">{euro(substrate.price)}</b>
              <span>{head.perBag}</span>
            </p>
            <BagOrder />
            <p className={s.about}>{about.text}</p>
          </div>
        </div>
        <InfoCard heap ground={substrate.ground} cutout={substrate.cutout} voice={info} quiet={about} />
        <CardLinks lines={about.links} />
      </div>
    </div>
  );
}
