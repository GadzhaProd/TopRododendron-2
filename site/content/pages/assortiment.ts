// Catalogue page (/assortiment): every text of the page. Source: the approved mockup, assortiment.html
// (tools/build_assortiment_a.py), taken word for word. Varieties and prices: content/varieties.ts; delivery and pick-up:
// content/shop.ts; phone, WhatsApp and routes: content/site.ts.

import { delivery } from '../shop';
import { phone, routes } from '../site';

/** keeps the last two words together: "een week" */
const keepLast = (text: string) => text.replace(/ (?=\S+$)/, '\u00a0');

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: 'Assortiment: alle maten en prijzen',
  description:
    'De prijslijst van Top Rhododendrons: zeven soorten rhododendrons met alle maten en prijzen per plant, inclusief btw. Vers gerooid met kluit; bezorgen in Nederland of gratis afhalen in Wekerom.',
} as const;

export const head = {
  crumb: 'Assortiment',
  title: 'Alle soorten, maten en prijzen.',
  lead: 'Prijzen per plant, inclusief btw. Kies een maat om te bestellen.',
} as const;

export const list = {
  label: 'Prijslijst',
  /** the column head of the ledger, from 1100 px */
  sizeHead: 'Hoogte bij levering',
  above: (cm: number) => `Boven ${cm}\u00a0cm`,
  sizesLabel: (name: string) => `Maten en prijzen van ${name}`,
  /** the sizes above the largest price class, up to the variety's own maximum */
  large: {
    range: (from: number, to: number) => `${from}–${to}\u00a0cm`,
    upTo: (cm: number) => `tot ${cm}\u00a0cm`,
    onRequest: 'op aanvraag',
  },
  height: (metres: string) => `Tot ${metres}\u00a0m hoog`,
  hardy: (degrees: number) => `Winterhard tot −${degrees}\u00a0°C`,
} as const;

/** the substrate's row at the end of the list */
export const substrateRow = {
  kicker: 'Ook los te koop',
  line: 'Voor het plantgat, 1\u00a0zak per plant',
  unit: 'Zak van 40\u00a0liter',
  priceLabel: (name: string) => `Prijs van ${name}`,
} as const;

export type InfoPart =
  | string
  | { text: string; href: string; external?: boolean }
  /** kept on one line */
  | { keep: InfoPart[] };

export const info = {
  title: 'Goed om te weten.',
  lead: 'Dit geldt voor alle soorten en maten.',
  rows: [
    { term: 'Hoogte', value: ['Bij levering, gemeten vanaf de bovenkant van de kluit'] },
    { term: 'Vers', value: ['Gerooid vlak voor levering, met kluit'] },
    { term: delivery.label, value: [keepLast(delivery.short.replace('€ ', '€\u00a0'))] },
    { term: delivery.pickupLabel, value: [delivery.pickupShort] },
    {
      term: 'Substraat',
      value: [{ text: 'Tuinturf-substraat', href: routes.substraat }, ', ', { keep: ['1 zak per plant'] }],
    },
    {
      term: 'Grotere maten',
      value: [
        'Stuur een ',
        { text: phone.whatsapp.label, href: phone.whatsapp.href, external: true },
        ' of ',
        { keep: ['bel ', { text: phone.call.display.replace(/ /g, '\u00a0'), href: phone.call.href }] },
      ],
    },
  ] as { term: string; value: InfoPart[] }[],
} as const;

export const close = {
  label: 'Verder',
  hedge: {
    title: 'Een haag of een groep?',
    text: 'Vul de maten in en zie hoeveel planten u nodig heeft.',
    cta: { label: 'Reken het aantal planten uit', href: routes.calculator },
  },
  trade: {
    title: 'Hovenier of grootverbruiker?',
    text: 'Een offerte per partij, binnen één werkdag.',
    cta: { label: 'Vraag een prijsopgave aan', href: routes.groothandel },
  },
} as const;
