// The page of a variety (/assortiment/[slug]): every text of the template. Source: the approved mockup, soort-*.html
// (tools/soort.py, tools/build_soorten.py), taken word for word. Names, facts, texts, photos and prices per variety:
// content/varieties.ts; delivery, btw and the cart button's words: content/shop.ts; phone and routes: content/site.ts.

import { euro, nbsp, sizeText } from '@/lib/format';
import { cartCopy, delivery } from '../shop';
import { largerSizesId, phone, routes } from '../site';
import { fromPrice, plantingTime, positionLabel, sizeSlots, substrate, type Variety } from '../varieties';

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: (name: string) => `${name} kopen`,
  /** the first half of "Over" (what the plant looks like), the "vanaf" price and what sets the nursery apart */
  description: (v: Variety) => {
    const look = v.about.split('. ')[0].split(': ').at(-1)!.replace(/\.$/, '');
    return `Rhododendron ${v.name}: ${look.charAt(0).toLowerCase()}${look.slice(1)}. Vanaf ${euro(fromPrice(v)).replace('\u00a0', ' ')} per plant, met kluit, rechtstreeks van de kwekerij en met 3 maanden aangroeigarantie.`;
  },
};

export const crumb = { label: 'Assortiment', href: routes.assortiment } as const;

export const photos = {
  label: 'Foto’s',
} as const;

/** a sentence of the page: plain words, the facts that have to be found at a glance (darker) and links */
export type Sentence = (string | { fact: string } | { text: string; href: string })[];

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** a range of months or numbers never breaks at its dash */
const whole = (text: string) => text.replace(/–/g, '\u2060–\u2060');

/** the plant in two lines under its name (owner, 27 Dec): when it flowers and where, how high and how hardy */
export const facts = (v: Variety): Sentence[] => [
  ['Bloeit in ', { fact: whole(lower(v.bloom)) }, `, in ${lower(positionLabel[v.position])}.`],
  ['Wordt ', { fact: nbsp(`tot ${v.height} m hoog`) }, ', winterhard ', { fact: nbsp(`tot −${v.hardy} °C`) }, '.'],
];

const askParts: ValuePart[] = [
  { text: phone.whatsapp.label, href: phone.whatsapp.href, external: true },
  ' of bel ',
  { text: nbsp(phone.call.display), href: phone.call.href },
];

export const buy = {
  label: 'Bestellen',
  sizeLegend: { main: 'Hoogte bij levering', rest: ', gemeten vanaf de kluit' },
  qtyLabel: 'Aantal',
  less: cartCopy.less('plant'),
  more: cartCopy.more('plant'),
  substrateLegend: {
    main: substrate.name,
    rest: `, 1\u00a0zak (${nbsp(substrate.bag)}) per\u00a0plant, ${euro(substrate.price)}\u00a0per\u00a0zak`,
  },
  substrateYes: 'Ja, erbij',
  substrateNo: 'Nee, niet nodig',
  guaranteeNote: {
    before: 'Is uw grond niet van zichzelf zuur en humusrijk, dan is substraat een voorwaarde voor de ',
    link: 'aangroeigarantie',
    after: '.',
    href: routes.garantie,
  },
  /** the line under the sizes: larger ones on request, or, where there are none, simply how to ask (no id: the price list
      leads here only from "op aanvraag") */
  ask: (v: Variety): { id?: string; term: string; value: ValuePart[] } =>
    v.range.max > sizeSlots[sizeSlots.length - 1].max
      ? { id: largerSizesId, term: 'Grotere maten', value: [` tot ${v.range.max}\u00a0cm, op aanvraag: `, ...askParts] }
      : { term: 'Vragen?', value: [' Stuur een ', ...askParts] },
  total: 'Totaal',
  /** the line in the phone bar: "3 × 60–80 cm + substraat" */
  barLine: (qty: number, size: string, withSubstrate: boolean) => `${qty} × ${size}${withSubstrate ? ' + substraat' : ''}`,
  /** the result in one sentence for a screen reader, after a change */
  said: (p: { qty: number; name: string; min: number; max: number; bags: number; total: string }) =>
    `${cartCopy.plants(p.qty)} ${p.name}, ${p.min} tot ${p.max} centimeter${p.bags ? `, met ${cartCopy.bags(p.bags)}` : ', zonder substraat'}, samen ${p.total}.`,
} as const;

/** a row of a list of facts (assortiment, Groothandel, substraat): a term and a value; a value may hold links, `keep` holds
    words on one line */
export type ValuePart = string | { text: string; href: string; external?: boolean } | { keep: ValuePart[] };
export type Row = { term: string; value: ValuePart[] };

/** the card under the photos and the order (owner, 27 Dec): the terms in the nursery's own voice, one thought a line, then
    the plant's needs */
export const info = {
  title: 'Bezorgen, afhalen en garantie',
  sentences: [
    ['Vers gerooid met kluit bezorgen wij uw planten voor ', { fact: `€\u00a0${delivery.price}` }, ' per\u00a0bestelling, meestal binnen een\u00a0week.'],
    ['Afhalen in Wekerom is ', { fact: 'gratis' }, '.'],
    ['U krijgt ', { fact: '3\u00a0maanden' }, ' ', { text: 'aangroeigarantie', href: routes.garantie }, '.'],
  ] satisfies Sentence[],
};

export const about = {
  title: 'Over deze soort',
  sentences: (v: Variety): Sentence[] => [
    [`${v.name} groeit ${lower(v.growth)} en wordt tot ${v.width}\u00a0m breed, in zure en losse grond met pH\u00a0${sizeText('4,5–6')}.`],
    [`Planten kan ${whole(lower(plantingTime))}.`],
  ],
  /** quiet lines under the card: a question and where its answer is */
  links: [
    { question: 'Haag of groep?', value: [{ text: 'Reken het aantal planten uit', href: routes.calculator }] },
    { question: 'Hovenier of grootverbruiker?', value: [{ text: 'Vraag een prijsopgave aan', href: routes.groothandel }] },
    { question: 'Planten en verzorgen?', value: [{ text: 'Lees de plantgids', href: `${routes.plantgids}#planten` }] },
  ],
} as const;

export const others = { title: 'Andere soorten.' } as const;
