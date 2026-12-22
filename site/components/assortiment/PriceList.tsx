// The price list: the seven varieties, each once, with every size and its price, and the substrate as the last row.
// From 1100 px one ledger (the size classes once, as column heads); below it each variety carries its own sizes as
// hairline rows. Every size is a link to the variety page with that size chosen (?maat=<min>-<max>); the large sizes on
// request lead to that page's line about them.
import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { list as copy, substrateRow } from '@/content/pages/assortiment';
import { facts } from '@/content/pages/soort';
import { routes } from '@/content/site';
import { cardCopy, factCopy, positionLabel, sizeSlots, substrate, varieties, type Photo, type Variety } from '@/content/varieties';
import { euro, sizeText } from '@/lib/format';
import { BloomIcon, ChevronRightIcon, HeightIcon, PositionIcon } from '../icons';
import s from './PriceList.module.css';

/** above the largest price class the price is on request */
const TOP = sizeSlots[sizeSlots.length - 1].max;
/** the column of the large sizes, after the five size classes */
const LARGE = sizeSlots.length;

const column = (k: number) => ({ '--k': k }) as CSSProperties;
/** the soft colour a price tile takes under the pointer (from 1100 px): the flower's own */
const glow = (color: string) => ({ '--g': color }) as CSSProperties;

function RowPhoto({ href, photo, focus, eager }: { href: string; photo: Photo; focus: string; eager?: boolean }) {
  return (
    // the name beside it is the same link: the photo is for the pointer only
    <Link className={s.photo} href={href} tabIndex={-1} aria-hidden="true">
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="(min-width: 1100px) 104px, (min-width: 600px) 132px, 104px"
        loading={eager ? 'eager' : 'lazy'}
        style={{ objectPosition: focus }}
      />
    </Link>
  );
}

/** one price (or "on request"): the size on the left, the price on the right; the whole row is the link */
function Price({ href, range, children }: { href: string; range: string; children: ReactNode }) {
  return (
    <Link className={s.price} href={href}>
      <span className={s.range}>{range}</span>
      {children}
      <ChevronRightIcon className={s.chevron} />
    </Link>
  );
}

function sizeCells(v: Variety) {
  const href = routes.variety(v.slug);
  const large = v.range.max > TOP;
  const firstSold = v.prices.findIndex(p => p != null);
  return (
    <ul className={s.sizes} role="list" aria-label={copy.sizesLabel(v.name)}>
      {sizeSlots.map((slot, k) => {
        const price = v.prices[k];
        // not grown in this size: an empty place in the ledger, no row elsewhere
        if (price == null) return <Empty key={slot.id} k={k} />;
        return (
          <li key={slot.id} className={[s.size, k > firstSold ? s.divided : ''].join(' ')} style={column(k)}>
            <Price href={`${href}?maat=${slot.min}-${slot.max}`} range={sizeText(slot.label)}>
              <b>{euro(price)}</b>
            </Price>
          </li>
        );
      })}
      {large ? (
        <li className={[s.size, s.divided, s.large].join(' ')} style={column(LARGE)}>
          <Price href={routes.largerSizes(v.slug)} range={copy.large.range(TOP, v.range.max)}>
            <em>
              <span className={s.upTo}>{copy.large.upTo(v.range.max)}</span> <span>{copy.large.onRequest}</span>
            </em>
          </Price>
        </li>
      ) : (
        <Empty k={LARGE} />
      )}
    </ul>
  );
}

function Empty({ k }: { k: number }) {
  return (
    <li className={s.empty} style={column(k)} aria-hidden="true">
      <i />
    </li>
  );
}

function VarietyRow({ variety: v, eager }: { variety: Variety; eager: boolean }) {
  const href = routes.variety(v.slug);
  return (
    <li className={s.item} style={glow(v.glow)}>
      <RowPhoto href={href} photo={v.photos.bush} focus={v.focus} eager={eager} />
      <div className={s.id}>
        <h2 className={['t-title', s.name].join(' ')}>
          <Link href={href}>{v.name}</Link>
        </h2>
        <ul className={s.facts} role="list">
          <li>
            <BloomIcon />
            <span>{cardCopy.bloom(v.bloom)}</span>
          </li>
          <li>
            <HeightIcon />
            <span>{factCopy.height(v.height)}</span>
          </li>
          <li>
            <PositionIcon position={v.position} />
            <span>
              <span className="sr-only">{facts.position}: </span>
              {positionLabel[v.position]}
            </span>
          </li>
        </ul>
      </div>
      {sizeCells(v)}
    </li>
  );
}

/** the substrate closes the list: one price cell for the bag, across the size columns (it is no size) */
function SubstrateRow() {
  return (
    <li className={s.item} style={glow(substrate.glow)}>
      <RowPhoto href={routes.substraat} photo={substrate.photo} focus="50% 70%" />
      <div className={s.id}>
        <p className={s.kicker}>{substrateRow.kicker}</p>
        <h2 className={['t-title', s.name].join(' ')}>
          <Link href={routes.substraat}>{substrate.name}</Link>
        </h2>
        <p className={s.subline}>{substrateRow.line}</p>
      </div>
      <ul className={s.sizes} role="list" aria-label={substrateRow.priceLabel(substrate.name)}>
        <li className={[s.size, s.bag].join(' ')}>
          <Price href={routes.substraat} range={substrateRow.unit}>
            <b>{euro(substrate.price)}</b>
          </Price>
        </li>
      </ul>
    </li>
  );
}

export function PriceList() {
  return (
    <section id="prijslijst" className={s.list} aria-label={copy.label}>
      <div className={['frame', s.in].join(' ')}>
        {/* the head of the ledger (from 1100 px); each link already says its own size */}
        <div className={s.cols} aria-hidden="true">
          <span className={s.colsLead}>{copy.sizeHead}</span>
          {sizeSlots.map((slot, k) => (
            <span key={slot.id} style={column(k)}>
              {sizeText(slot.label)}
            </span>
          ))}
          <span style={column(LARGE)}>{copy.above(TOP)}</span>
        </div>
        <ul className={s.rows} role="list">
          {varieties.map((v, i) => (
            <VarietyRow key={v.slug} variety={v} eager={i < 3} />
          ))}
          <SubstrateRow />
        </ul>
      </div>
    </section>
  );
}
