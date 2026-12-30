// The page of the substrate (/substraat): every text of the page. Source: the approved mockup, substraat.html
// (tools/build_substraat.py, tools/substraat.js), taken word for word; since 30 Dec the two lists are sentences on a card.
// The name, the bag price and the photo: content/varieties.ts (substrate); the cart button's words: content/shop.ts; phone
// and routes: content/site.ts.
// The facts about the substrate (content, pH, composition, use) await the owner (docs/anketa-vladelca.md).

import { euro, nbsp, sizeText } from '@/lib/format';
import { cartCopy } from '../shop';
import { phone, routes } from '../site';
import { substrate } from '../varieties';
import { buy as varietyBuy, type Sentence } from './soort';

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: `${substrate.name} kopen`,
  description: `${substrate.name} voor rhododendrons: ${euro(substrate.price).replace('\u00a0', ' ')} per zak van 40 liter, of los in uw aanhanger. Af te halen op de kwekerij in Wekerom, ook zonder bestelling; met planten bezorgd.`,
};

export const crumb = { label: 'Assortiment', href: routes.assortiment } as const;

export const photo = {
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

/** the card: pick-up first, on its own the only way (owner, 4 Dec); the texts of the old lists as sentences (owner, 30 Dec) */
export const info = {
  title: 'Afhalen, bezorgen en gebruik',
  sentences: [
    ['Afhalen in Wekerom is ', { fact: 'gratis' }, ', ook zonder\u00a0bestelling.'],
    ['Bezorgen kan ', { fact: 'alleen samen met planten' }, '.'],
    ['Reken op ', { fact: '1\u00a0zak per\u00a0plant' }, ': ', { text: 'zo\u00a0plant\u00a0u', href: `${routes.plantgids}#planten` }, '.'],
  ] satisfies Sentence[],
};

export const about = {
  title: 'Over tuinturf',
  /** under the order */
  text: 'Rhododendrons willen zure, losse grond. Met tuinturf in het plantgat heeft de plant dat vanaf het begin.',
  sentences: [
    [`Veenmos, perliet en organische bark, met pH\u00a0${sizeText('4,5–5,5')}. Ook voor azalea’s en hortensia’s.`],
    // the guarantee's condition, any acid substrate (owner, 8 Dec): the same sentence as on a variety page
    [varietyBuy.guaranteeNote.before, { text: varietyBuy.guaranteeNote.link, href: varietyBuy.guaranteeNote.href }, varietyBuy.guaranteeNote.after],
  ] satisfies Sentence[],
  /** quiet lines under the card */
  links: [
    {
      question: 'Grote hoeveelheid, of los in uw aanhanger?',
      value: [
        'Stuur een ',
        { text: phone.whatsapp.label, href: phone.whatsapp.href, external: true },
        ' of bel ',
        { text: nbsp(phone.call.display), href: phone.call.href },
      ],
    },
    { question: 'Planten en verzorgen?', value: [{ text: 'Lees de plantgids', href: `${routes.plantgids}#planten` }] },
  ],
};

export const others = { title: 'Onze rhododendrons.' } as const;
