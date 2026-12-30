// "Zeven soorten uit eigen kweek." (the "Sad"): seven cards on a soft garden field; one row from 1100 px. The substrate
// is an eighth tile below 1100 px and a quiet line under the row from 1100 px.
import Image from 'next/image';
import Link from 'next/link';
import { assortment as copy } from '@/content/pages/home';
import { routes } from '@/content/site';
import { substrate, varieties } from '@/content/varieties';
import { euro } from '@/lib/format';
import { Button } from '../Button';
import { PlantCard, VarietyCard } from '../VarietyCard';
import { EqualNames } from './EqualNames';
import s from './Assortment.module.css';

const SIZES = '(min-width: 1600px) 180px, (min-width: 1100px) 13vw, (min-width: 720px) 23vw, (min-width: 600px) 30vw, (min-resolution: 2.5dppx) 31vw, 46vw';

export function Assortment() {
  const price = euro(substrate.price);
  return (
    <section id="assortiment" className={s.sd} aria-labelledby="h-sd">
      <div className={['frame', s.in].join(' ')}>
        <div className={s.head}>
          <h2 id="h-sd" className="t-headline">
            {copy.title}
          </h2>
          <p className={['t-lead', s.lead].join(' ')}>
            <span>{copy.lead[0]}</span> <span>{copy.lead[1]}</span>
          </p>
        </div>

        <EqualNames className={s.grid}>
          {varieties.map(v => (
            <VarietyCard key={v.slug} variety={v} imageSizes={SIZES} />
          ))}
          <PlantCard
            className={s.substrate}
            href={routes.substraat}
            photo={{ ...substrate.photo, alt: '' }}
            focus="50% 70%"
            title={substrate.name}
            line={copy.substrate.line}
            priceLead={copy.substrate.priceLead}
            price={price}
            note={copy.substrate.note}
            imageSizes={SIZES}
          />
          <div className={s.field} aria-hidden="true">
            <span className={s.wash} />
            <span className={s.grain} />
          </div>
        </EqualNames>

        <div className={s.foot}>
          <Link className={s.subline} href={routes.substraat}>
            <Image src={substrate.photo.src} alt="" width={44} height={44} />
            <span>
              {copy.substrate.footLead} <u>{substrate.name}</u>
              {copy.substrate.footPrice(price)}
            </span>
          </Link>
          <Button href={copy.more.href} className={s.more}>
            {copy.more.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
