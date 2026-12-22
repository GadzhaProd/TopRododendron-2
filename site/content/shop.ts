// The shop's terms as the visitor reads them: delivery, pick-up, payment, guarantee, btw.
// Provisional until the owner confirms (PRODUCT.md, "Open, awaiting the owner"); never hard-code these in components.

import { routes } from './site';

export const delivery = {
  /** € per order, mainland Netherlands, no zones or thresholds */
  price: 75,
  label: 'Bezorgen',
  short: '€ 75 per bestelling, meestal binnen een week',
  pickupLabel: 'Afhalen',
  pickupShort: 'Gratis, in Wekerom',
  islandsNote: 'Waddeneilanden alleen in overleg per telefoon.',
} as const;

export const btw = {
  plantsRate: 0.09,
  /** the small words beside a total */
  inclExcl: 'incl. btw, excl. bezorging',
  exclDelivery: 'excl. bezorging',
  incl: 'incl. btw',
} as const;

/** One wording of the guarantee on every page (PRODUCT.md, Product Principles 2). */
export const guarantee = {
  short: '3 maanden aangroeigarantie na levering',
  name: 'Aangroeigarantie',
  pdf: { href: routes.garantiePdf, label: 'Alle voorwaarden als pdf' },
} as const;

/**
 * A transfer: the site shows no account number. The payment details go out by e-mail with the order (decided 21 Dec
 * 2026); the real IBAN comes with the shop's e-mails (MIGRATION.md, "Обязательно до запуска").
 */
// the word joiner keeps "e-mail" on one line
export const transferDetails = 'De betaalgegevens ontvangt u per e-\u2060mail.';

export const payment = {
  methods: [
    { id: 'ideal', label: 'iDEAL | Wero, direct bij het bestellen', icon: { src: '/img/pay/ideal.svg', width: 38, height: 24 } },
    { id: 'transfer', label: 'Per overschrijving, binnen 7 dagen' },
    { id: 'onReceipt', label: 'Bij ontvangst: contant of met een betaalverzoek' },
  ],
} as const;

export const cartCopy = {
  title: 'Winkelwagen',
  empty: 'leeg',
  emptyTitle: 'Uw winkelwagen is nog leeg',
  // the second sentence never breaks: "1 plant." does not stand alone on a line
  emptyText: 'Kies een soort en een maat. U\u00a0bestelt\u00a0vanaf\u00a01\u00a0plant.',
  emptyCta: { label: 'Bekijk de planten', href: routes.assortiment },
  listLabel: 'In uw winkelwagen',
  total: 'Totaal',
  totalNote: 'incl. btw',
  deliveryLong: 'Exclusief bezorging (€ 75 per bestelling); afhalen in Wekerom is gratis.',
  deliveryShort: 'Bezorging € 75, afhalen gratis.',
  onlySubstrateLong: 'Alleen substraat bezorgen wij niet; u haalt het gratis af in Wekerom.',
  onlySubstrateShort: 'Alleen afhalen, gratis in Wekerom.',
  checkout: { label: 'Verder naar bestellen', href: routes.bestellen },
  /** opens the cart from the phone's buy bar */
  view: 'Bekijk winkelwagen',
  close: 'Sluiten',
  remove: (title: string) => `${title} verwijderen`,
  removeTitle: 'Verwijder',
  /** in the place of a line just taken out, for a few seconds */
  removed: 'Verwijderd.',
  undo: 'Zet terug',
  undoLabel: (title: string) => `Zet terug: ${title}`,
  /** for a screen reader */
  removedSaid: (title: string) => `${title} verwijderd.`,
  undoSaid: (title: string) => `${title} teruggezet.`,
  qtyGroup: (title: string) => `Aantal ${title}`,
  less: (unit: string) => `Eén ${unit} minder`,
  more: (unit: string) => `Eén ${unit} meer`,
  plants: (n: number) => `${n} ${n === 1 ? 'plant' : 'planten'}`,
  bags: (n: number) => `${n} ${n === 1 ? 'zak substraat' : 'zakken substraat'}`,
  bagsShort: (n: number) => `${n} ${n === 1 ? 'zak' : 'zakken'}`,
  perPlant: 'per plant',
} as const;

/** The "In winkelwagen" button of a page: its answer and what a screen reader hears. */
export const addCopy = {
  add: 'In winkelwagen',
  added: 'Toegevoegd ✓',
  status: (plants: number, bags: number) =>
    `${[plants ? cartCopy.plants(plants) : '', bags ? cartCopy.bags(bags) : ''].filter(Boolean).join(' en ')} toegevoegd aan uw winkelwagen.`,
} as const;
