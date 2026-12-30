// Step 1, "Bezorgen of afhalen.": nothing chosen at first; delivery asks the address, pick-up shows the field. With
// substrate only there is no delivery. Mockup: .bs-way, [data-way].
import Image from 'next/image';
import { way as copy } from '@/content/pages/bestellen';
import { delivery } from '@/content/shop';
import type { Way } from '@/lib/checkout/form';
import { isIslandPostcode } from '@/lib/checkout/postcode';
import { OptionCard } from '../Choice';
import { AddressFields } from './AddressFields';
import type { Field } from './fields';
import { Hours, RouteLink } from './Pickup';
import s from './Steps.module.css';

export function WayStep({
  way,
  onWay,
  substrateOnly,
  postcode,
  error,
  field,
}: {
  way: Way;
  onWay: (way: Way) => void;
  substrateOnly: boolean;
  postcode: string;
  error?: string;
  field: Field;
}) {
  const card = (value: 'bezorgen' | 'afhalen') => (
    <OptionCard
      name="way"
      value={value}
      title={copy.options[value].label}
      aside={value === 'bezorgen' ? copy.options.bezorgen.price : undefined}
      className={s.way}
      checked={way === value}
      onChange={() => onWay(value)}
      aria-describedby={[error ? 'e-way' : '', value === 'bezorgen' && way !== 'afhalen' ? 'way-islands' : ''].filter(Boolean).join(' ') || undefined}
    >
      {copy.options[value].sub}
    </OptionCard>
  );
  const { pickup, island } = copy;
  return (
    <>
      <div className={s.ways} role="radiogroup" aria-labelledby="h-s2" aria-invalid={error ? true : undefined} aria-describedby={error ? 'e-way' : undefined}>
        {substrateOnly ? null : card('bezorgen')}
        {card('afhalen')}
      </div>
      {error ? (
        <p className={s.error} id="e-way">
          {error}
        </p>
      ) : null}
      {substrateOnly ? <p className={s.hint}>{copy.substrateOnly}</p> : null}
      {/* "In heel Nederland" has one exception: said before the address, gone once pick-up is chosen */}
      {substrateOnly || way === 'afhalen' ? null : (
        <p className={s.hint} id="way-islands">
          {delivery.islandsNote}
        </p>
      )}
      {way === 'bezorgen' ? (
        <div className={s.wayBlock}>
          <AddressFields prefix="" field={field} />
          {/* the live region stays in the page, so the line is heard when it appears */}
          <div role="status">
            {isIslandPostcode(postcode) ? (
              <p className={s.island}>
                {island.before}
                <a className={s.nowrap} href={island.call.href}>
                  {island.call.text}
                </a>
                {island.or}
                <a href={island.whatsapp.href} target="_blank" rel="noopener noreferrer">
                  {island.whatsapp.text}
                </a>
                {island.end}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
      {way === 'afhalen' ? (
        <div className={[s.wayBlock, s.pickup].join(' ')}>
          <div className={s.photo}>
            <Image
              src={pickup.photo.src}
              alt={pickup.photo.alt}
              width={pickup.photo.width}
              height={pickup.photo.height}
              sizes="(min-width: 600px) 340px, 160px"
            />
          </div>
          <dl>
            <div>
              <dt>{pickup.whereLabel}</dt>
              <dd>
                <p>{pickup.where}</p>
                <RouteLink />
              </dd>
            </div>
            <div>
              <dt>{pickup.hoursLabel}</dt>
              <dd>
                <Hours />
              </dd>
            </div>
          </dl>
        </div>
      ) : null}
    </>
  );
}
