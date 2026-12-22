// The page of a variety (/assortiment/[slug]): every text of the template. Source: the approved mockup, soort-*.html
// (tools/soort.py, tools/build_soorten.py), taken word for word. Names, facts, texts, photos and prices per variety:
// content/varieties.ts; delivery, btw and the cart button's words: content/shop.ts; phone and routes: content/site.ts.

import { euro, nbsp } from '@/lib/format';
import { cartCopy, delivery } from '../shop';
import { largerSizesId, phone, routes } from '../site';
import { fromPrice, plantingTime, substrate, type Variety } from '../varieties';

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

export const facts = {
  bloom: 'Bloei',
  position: 'Standplaats',
  height: 'Hoogte, volgroeid',
} as const;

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
  total: 'Totaal',
  /** the line in the phone bar: "3 × 60–80 cm + substraat" */
  barLine: (qty: number, size: string, withSubstrate: boolean) => `${qty} × ${size}${withSubstrate ? ' + substraat' : ''}`,
  /** the result in one sentence for a screen reader, after a change */
  said: (p: { qty: number; name: string; min: number; max: number; bags: number; total: string }) =>
    `${cartCopy.plants(p.qty)} ${p.name}, ${p.min} tot ${p.max} centimeter${p.bags ? `, met ${cartCopy.bags(p.bags)}` : ', zonder substraat'}, samen ${p.total}.`,
} as const;

/** a row of a list of facts: a term and a value; a value may hold links, `keep` holds words on one line; a row another page
    leads to has an id */
export type ValuePart = string | { text: string; href: string; external?: boolean } | { keep: ValuePart[] };
export type Row = { id?: string; term: string; value: ValuePart[] };

const askParts: ValuePart[] = [
  { text: phone.whatsapp.label, href: phone.whatsapp.href, external: true },
  ' of bel ',
  { text: nbsp(phone.call.display), href: phone.call.href },
];

export const info = {
  title: 'Bezorgen, afhalen en garantie',
  rows: (v: Variety, largestSize: number): Row[] => [
    { term: delivery.label, value: [delivery.short.replace('€ ', '€\u00a0').replace('een week', 'een\u00a0week')] },
    { term: delivery.pickupLabel, value: [delivery.pickupShort] },
    { term: 'Garantie', value: [{ text: '3 maanden aangroeigarantie', href: routes.garantie }] },
    { term: 'Vers', value: ['Gerooid vlak voor levering, met kluit'] },
    v.range.max > largestSize
      ? { id: largerSizesId, term: 'Grotere maten', value: [`Tot ${v.range.max}\u00a0cm, op aanvraag: `, ...askParts] }
      : { term: 'Vragen', value: ['Stuur een ', ...askParts] },
  ],
};

export const about = {
  title: 'Over deze soort',
  factsTitle: 'Kenmerken',
  rows: (v: Variety): Row[] => [
    { term: 'Breedte', value: [`Tot ${v.width}\u00a0m`] },
    { term: 'Groei', value: [v.growth] },
    { term: 'Grond', value: ['Zuur en los, pH 4,5–6'] },
    { term: 'Planttijd', value: [plantingTime] },
  ],
  /** quiet lines under the lists: a question and where its answer is */
  links: [
    { question: 'Haag of groep?', label: 'Reken het aantal planten uit', href: routes.calculator },
    { question: 'Hovenier of grootverbruiker?', label: 'Vraag een prijsopgave aan', href: routes.groothandel },
    { question: 'Planten en verzorgen?', label: 'Lees de plantgids', href: `${routes.plantgids}#planten` },
  ],
} as const;

export const others = { title: 'Andere soorten.' } as const;
