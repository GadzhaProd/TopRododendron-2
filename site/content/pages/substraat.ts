// The page of the substrate (/substraat): every text of the page. Source: the approved mockup, substraat.html
// (tools/build_substraat.py, tools/substraat.js), taken word for word. The name, the bag price and the photo:
// content/varieties.ts (substrate); the cart button's words and pick-up: content/shop.ts; phone and routes: content/site.ts.
// The facts about the substrate (content, pH, composition, use) await the owner (docs/anketa-vladelca.md).

import { euro, nbsp } from '@/lib/format';
import { cartCopy, delivery } from '../shop';
import { phone, routes } from '../site';
import { substrate } from '../varieties';
import { buy as varietyBuy, type Row, type ValuePart } from './soort';

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: `${substrate.name} kopen`,
  description: `${substrate.name} voor rhododendrons: ${euro(substrate.price).replace('\u00a0', ' ')} per zak van 40 liter, of los in uw aanhanger. Af te halen op de kwekerij in Wekerom, ook zonder bestelling; met planten bezorgd.`,
};

export const crumb = { label: 'Assortiment', href: routes.assortiment } as const;

export const photo = {
  groupLabel: 'Foto',
  alt: `${substrate.name} van dichtbij`,
} as const;

export const head = {
  lead: 'Zure grond voor het plantgat van uw rhododendron. Ook los te koop, zonder planten.',
  perBag: 'per zak van 40\u00a0liter',
} as const;

export const buy = {
  label: varietyBuy.label,
  qtyLabel: 'Aantal zakken',
  less: cartCopy.less('zak'),
  more: cartCopy.more('zak'),
  total: varietyBuy.total,
  totalNote: 'Incl. btw, afhalen in Wekerom',
  /** the line in the phone bar: "3 × 40 liter" */
  barLine: (qty: number) => `${qty} × 40 liter`,
  /** the result in one sentence for a screen reader, after a change */
  said: (qty: number, total: string) => `${cartCopy.bags(qty)}, samen ${total}.`,
} as const;

const askParts: ValuePart[] = [
  { text: phone.whatsapp.label, href: phone.whatsapp.href, external: true },
  ' of bel ',
  { text: nbsp(phone.call.display), href: phone.call.href },
];

/** under the button: pick-up first, on its own the only way (owner, 4 Dec) */
export const info: { title: string; rows: Row[] } = {
  title: 'Afhalen, bezorgen, hoeveelheid en gebruik',
  rows: [
    { term: delivery.pickupLabel, value: [`${delivery.pickupShort}; ook zonder bestelling`] },
    { term: delivery.label, value: ['Alleen samen met planten'] },
    {
      term: 'Elke hoeveelheid',
      value: ['In zakken, of los in uw aanhanger. Voor een grote hoeveelheid maken wij een prijs: stuur een ', ...askParts],
    },
    { term: 'Gebruik', value: ['1 zak per plant, in het plantgat; ', { text: 'zo plant u', href: `${routes.plantgids}#planten` }] },
    // the guarantee's condition, any acid substrate (owner, 8 Dec): the same sentence as on a variety page
    {
      term: 'Garantie',
      value: [varietyBuy.guaranteeNote.before, { text: varietyBuy.guaranteeNote.link, href: varietyBuy.guaranteeNote.href }, varietyBuy.guaranteeNote.after],
    },
  ],
};

export const about = {
  title: 'Over tuinturf',
  text: 'Rhododendrons willen zure, losse grond. Met tuinturf in het plantgat heeft de plant dat vanaf het begin.',
  factsTitle: 'Kenmerken',
  rows: [
    { term: 'Inhoud', value: ['40 liter'] },
    { term: 'Zuurgraad', value: ['pH 4,5–5,5'] },
    { term: 'Samenstelling', value: ['Veenmos, perliet en organische bark'] },
    { term: 'Geschikt voor', value: ['Rhododendrons, azalea’s en hortensia’s'] },
  ] as Row[],
};

export const others = { title: 'Onze rhododendrons.' } as const;
