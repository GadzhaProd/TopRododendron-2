// The checkout (/bestellen) and the confirmation (/bestellen/bedankt): every text, verbatim from the approved mockup
// (bestellen.html, bestellen-bedankt.html, tools/build_bestellen_a.py). Prices and terms: content/shop.ts and
// content/varieties.ts; phone, field address and routes: content/site.ts.

import type { FieldKey, PayMethod, ProblemCode } from '@/lib/checkout/form';
import { nbsp } from '@/lib/format';
import { btw, cartCopy, delivery, transferDetails } from '../shop';
import { addresses, nursery, phone, routes } from '../site';
import { formId } from './groothandel';

const call = { text: nbsp(phone.call.display), href: phone.call.href };
const whatsapp = { text: phone.whatsapp.label, href: phone.whatsapp.href };
const quoteHref = `${routes.groothandel}#${formId}`;

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: 'Bestellen',
  description: `Rond uw bestelling bij Top Rhododendrons af: bezorgen in Nederland voor € ${delivery.price} per bestelling of gratis afhalen in Wekerom. Prijzen inclusief btw; de dag kiezen we samen.`,
};

export const thanksMeta = {
  title: 'Bestelling ontvangen',
  description: 'Uw bestelling bij Top Rhododendrons is ontvangen.',
};

export const head = {
  trail: [{ label: 'Assortiment', href: routes.assortiment }],
  crumb: 'Bestellen',
  title: 'Bestellen.',
  emptyTitle: cartCopy.emptyTitle + '.',
  emptyText: cartCopy.emptyText,
  emptyCta: cartCopy.emptyCta,
  doneTitle: 'Dank u. Uw bestelling is ontvangen.',
  noOrderTitle: 'Er is geen bestelling gevonden.',
  noOrderText: 'Bestellen gaat via de winkelwagen: kies een soort en een maat.',
  flowLabel: 'Bestelling',
  /** the form needs JavaScript: shown when it is off, or when the form is still not there after some seconds */
  noForm: { text: 'Laadt het bestelformulier niet? Zet JavaScript aan in uw browser of bestel per telefoon:', call },
} as const;

export const summary = {
  title: 'Uw bestelling.',
  edit: 'Wijzig',
  toggleLabel: (open: boolean, total: string, noWay: boolean) => `Uw bestelling ${open ? 'verbergen' : 'tonen'}, totaal ${total}${noWay ? ` ${btw.exclDelivery}` : ''}`,
  youOrder: 'U bestelt',
  /** one line beside the total on the narrowest phone: with plants in the order "4 zakken" says enough */
  count: (plants: number, bags: number) => (plants && bags ? `${cartCopy.plants(plants)}, ${cartCopy.bagsShort(bags)}` : plants ? cartCopy.plants(plants) : cartCopy.bags(bags)),
  /** under the total of the phone's bar, until delivery or pick-up is chosen */
  noDelivery: btw.exclDelivery,
  plants: 'Planten',
  plantsAndSubstrate: 'Planten en substraat',
  substrate: 'Substraat',
  noWay: 'Bezorgen of afhalen',
  noWayValue: 'nog te kiezen',
  delivery: delivery.label,
  pickup: 'Afhalen in Wekerom',
  total: 'Totaal',
  totalNote: 'inclusief btw',
  more: (sorts: number, substrate: boolean) =>
    `en nog ${sorts ? `${sorts} ${sorts === 1 ? 'soort' : 'soorten'}` : ''}${substrate ? `${sorts ? ' en ' : ''}substraat` : ''}`,
} as const;

/** the lines of the guarantee, the cancellation and the withdrawal right (private buyers only) */
export const terms = {
  plants: {
    before: '3\u00a0maanden ',
    guarantee: { text: 'aangroeigarantie', href: routes.garantie },
    middle: '. Annuleren kan kosteloos tot wij rooien; voor levende planten geldt geen ',
    withdrawal: { text: 'bedenktijd', href: `${routes.voorwaarden}#bedenktijd` },
    substrate: ', voor substraat 14\u00a0dagen',
    end: '.',
  },
  substrateOnly: {
    link: { text: '14\u00a0dagen bedenktijd', href: `${routes.voorwaarden}#bedenktijd` },
    after: ' na ontvangst.',
  },
  batch: {
    text: 'Bestelt u 25 planten of meer, bijvoorbeeld voor een haag? Dan maken wij een prijs voor de hele partij. ',
    link: { text: 'Vraag een offerte aan', href: quoteHref },
  },
} as const;

export const wizard = {
  back: 'Terug',
  next: 'Verder',
  step: (n: number, of: number) => `Stap ${n} van ${of}`,
} as const;

export const way = {
  title: 'Bezorgen of afhalen.',
  titleSubstrate: 'Afhalen.',
  options: {
    bezorgen: { label: delivery.label, sub: 'In heel Nederland', price: nbsp(`€ ${delivery.price}`) },
    afhalen: { label: delivery.pickupLabel, sub: 'Op ons veld in Wekerom' },
  },
  error: 'Kies bezorgen of afhalen.',
  substrateOnly: 'Alleen substraat bezorgen wij niet; u haalt het af in Wekerom.',
  island: { before: 'Bezorgen op de Waddeneilanden spreken wij persoonlijk af. Bel ', or: ' of stuur een ', end: '.', call, whatsapp },
  pickup: {
    photo: { src: '/img/hero-field.jpg', width: 2048, height: 1143, alt: 'Ons rhododendronveld in Wekerom, in bloei' },
    whereLabel: 'Waar',
    where: addresses.field.display,
    route: { text: 'Route', href: addresses.field.href },
    hoursLabel: 'Afhaaltijden op de afgesproken dag',
    /** a line may only break between these */
    hours: ['ma–vr 08:00–17:00', 'za 09:00–13:00'],
  },
} as const;

export const calendar = {
  title: 'Wanneer komt het u uit?',
  previous: 'Vorige maand',
  next: 'Volgende maand',
  /** the column heads, Monday first */
  heads: ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'],
  /** from Sunday, as Date.getDay() counts */
  days: ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'],
  daysLong: ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'],
  months: ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
  chosen: (day: string) => `Voorkeur: ${day}`,
  clear: 'Wissen',
  saturday: 'Zaterdag kan alleen bij afhalen. Kies een andere dag.',
  none: 'Geen dag gekozen? Dan zo snel mogelijk, meestal binnen een week.',
  asSoon: 'Zo snel mogelijk',
} as const;

export const details = {
  title: 'Uw gegevens.',
  optional: '(optioneel)',
  labels: {
    naam: 'Naam',
    email: 'E-mailadres',
    tel: 'Telefoonnummer',
    bedrijf: 'Bedrijfsnaam',
    kvk: 'KvK-nummer',
    btw: 'Btw-nummer',
    opmerking: 'Opmerking',
    postcode: 'Postcode',
    huisnr: 'Huisnummer',
    toev: 'Toevoeging',
    straat: 'Straat',
    plaats: 'Plaats',
  },
  telHint: 'Wij bellen u om de dag af te spreken.',
  business: 'Ik bestel zakelijk',
  businessHint: 'U\u00a0krijgt een factuur op naam van uw bedrijf. De aangroeigarantie geldt alleen voor particulieren.',
  otherInvoice: 'Factuuradres wijkt af van het bezorgadres',
  invoiceTitle: 'Factuuradres',
  quote: { before: 'Vanaf 25 planten? ', link: { text: 'Vraag een offerte aan', href: quoteHref }, end: '.' },
  addNote: 'Opmerking toevoegen',
  noteHint: 'Bijvoorbeeld een smalle straat, of waar wij de planten kunnen neerzetten.',
} as const;

/**
 * The mockup has no address service: only the postcode of the nursery's own office fills street and town. The live shop
 * needs a real postcode and house number lookup (BAG, docs/live-site-backlog.md).
 */
export const sampleAddress = { postcode: '6731DB', straat: 'Esserbroekweg', plaats: 'Otterlo' } as const;

const postcodeError = {
  empty: 'Vul uw postcode in.',
  invalid: 'Wij bezorgen alleen in Nederland. Vul een Nederlandse postcode in, bijvoorbeeld 6731 DB.',
  island: 'Dit is een postcode op de Waddeneilanden.',
};
const numberError = { empty: 'Vul een huisnummer in.', invalid: 'Vul alleen het nummer in; een letter of toevoeging hoort bij Toevoeging.' };
const one = (text: string) => ({ empty: text, invalid: text });

export const errors: Record<FieldKey, Partial<Record<ProblemCode, string>>> = {
  naam: one('Vul uw naam in.'),
  email: { empty: 'Vul uw e-mailadres in.', invalid: 'Vul een geldig e-mailadres in.' },
  tel: { empty: 'Vul uw telefoonnummer in.', invalid: 'Vul een geldig telefoonnummer in.' },
  bedrijf: one('Vul een bedrijfsnaam in.'),
  kvk: one('Een KvK-nummer heeft 8 cijfers.'),
  btw: one('Een btw-nummer ziet eruit als NL123456789B01.'),
  postcode: postcodeError,
  huisnr: numberError,
  straat: one('Vul een straat in.'),
  plaats: one('Vul een plaats in.'),
  'f-postcode': postcodeError,
  'f-huisnr': numberError,
  'f-straat': one('Vul een straat in.'),
  'f-plaats': one('Vul een plaats in.'),
};

/** above the button, after a press that could not place the order */
export const sendMessage = {
  way: way.error,
  island: 'Bezorgen op de Waddeneilanden gaat niet via de site.',
  open: 'Er zijn nog velden om in te vullen.',
};

export const payment = {
  title: 'Betalen.',
  methods: [
    { id: 'ideal', label: 'iDEAL | Wero', sub: '', line: 'U\u00a0betaalt direct via uw eigen bank.', icon: { src: '/img/pay/ideal.svg', width: 38, height: 24 } },
    {
      id: 'transfer',
      label: 'Per overschrijving',
      sub: '',
      line: 'U\u00a0krijgt onze rekeninggegevens in de bevestiging. Wij rooien zodra uw betaling binnen is.',
      /** bags are not dug */
      lineSubstrate: 'U\u00a0krijgt onze rekeninggegevens in de bevestiging. Wij zetten uw zakken klaar zodra uw betaling binnen is.',
      icon: null,
    },
    {
      id: 'onReceipt',
      label: 'Bij ontvangst',
      // the words beside the name and the sentence above the button say it
      sub: 'contant of betaalverzoek',
      line: '',
      icon: null,
    },
  ] as { id: PayMethod; label: string; sub: string; line: string; lineSubstrate?: string; icon: { src: string; width: number; height: number } | null }[],
  /** above the button: when and how the customer pays, once delivery or pick-up is chosen */
  sentence: (pay: PayMethod, total: string, delivered: boolean) =>
    pay === 'ideal'
      ? `U betaalt nu ${total} met iDEAL.`
      : pay === 'transfer'
        ? `U betaalt ${total} per overschrijving, binnen 7 dagen.`
        : `U betaalt ${total}${delivered ? ' bij bezorging' : ' bij het afhalen'}, contant of met een betaalverzoek.`,
};

export const overview = {
  title: 'Overzicht.',
  rows: { delivery: delivery.label, pickup: delivery.pickupLabel, day: 'Voorkeur', details: 'Gegevens', invoice: 'Factuur', note: details.labels.opmerking },
  fieldAddress: 'Op ons veld in Wekerom',
  edit: 'Wijzig',
  editWay: 'Wijzig: bezorgen of afhalen',
  editDay: 'Wijzig: voorkeur',
  editDetails: 'Wijzig: uw gegevens',
  editInvoice: 'Wijzig: factuur',
  editNote: 'Wijzig: opmerking',
  editPayment: 'Wijzig: betalen',
  legal: {
    before: 'Met uw bestelling gaat u akkoord met onze ',
    terms: { text: 'algemene voorwaarden', href: routes.voorwaarden },
    middle: '. Zie ook onze ',
    privacy: { text: 'privacyverklaring', href: routes.privacy },
    end: '.',
  },
  send: 'Bestellen en betalen',
  questions: { before: 'Vragen? Bel ', call, end: '.' },
} as const;

/** "Na uw bestelling.": three steps, worded for the choice */
export const after = {
  title: 'Na uw bestelling.',
  steps: (onlySubstrate: boolean) => ['Afspreken', onlySubstrate ? 'Klaarzetten' : 'Rooien', 'Ontvangen'],
  call: 'Wij bellen u binnen één werkdag om de dag af te spreken.',
  dig: (pickup: boolean, onlySubstrate: boolean) => {
    if (onlySubstrate) return 'Wij zetten uw zakken substraat voor u klaar.';
    return pickup ? 'Wij rooien uw planten en zetten ze voor u klaar.' : 'Wij rooien uw planten vlak voor de levering, met kluit.';
  },
  receive: (way: '' | 'bezorgen' | 'afhalen', chosenDay: boolean) => {
    if (chosenDay && way === 'bezorgen') return 'Wij bezorgen op de afgesproken dag.';
    if (chosenDay && way === 'afhalen') return 'U haalt ze af op de afgesproken dag, op ons veld in Wekerom.';
    if (chosenDay) return 'Op de afgesproken dag: bezorgd, of afgehaald in Wekerom.';
    if (way === 'bezorgen') return 'Meestal bezorgen wij binnen een week.';
    if (way === 'afhalen') return 'Meestal haalt u ze binnen een week af, op ons veld in Wekerom.';
    return 'Meestal binnen een week: bezorgd, of afgehaald in Wekerom.';
  },
} as const;

export const thanks = {
  /** the number stands between them */
  number: { before: 'Bestelnummer ', after: '. U\u00a0krijgt een bevestiging op ' },
  cards: {
    deliveryTitle: 'Bezorgadres',
    pickupTitle: delivery.pickupLabel,
    fieldAddress: addresses.field.display,
    paymentTitle: 'Betaling',
    invoiceTitle: 'Factuur',
    noteTitle: 'Opmerking',
    day: (day: string) => (day ? `Voorkeur: ${day}` : calendar.asSoon),
    kvk: (n: string) => `KvK ${n}`,
    btw: (n: string) => `btw ${n}`,
    sameAddress: 'Factuuradres gelijk aan het bezorgadres',
    method: (pay: PayMethod) => (pay === 'transfer' ? 'Per overschrijving' : ''),
    /** the order number stands between them */
    transfer: { before: (total: string) => `Maak ${total} binnen 7\u00a0dagen over, onder vermelding van `, after: `. ${transferDetails}` },
    paid: (pay: Exclude<PayMethod, 'transfer'>, delivered: boolean) =>
      pay === 'ideal' ? 'Betaald met iDEAL.' : `U betaalt${delivered ? ' bij bezorging' : ' bij het afhalen'}, contant of met een betaalverzoek.`,
  },
  question: {
    before: 'Een vraag over uw bestelling? Bel ',
    or: ' of stuur een ',
    end: '.',
    call,
    whatsapp,
    portrait: { src: '/img/owner-portrait-m.webp', alt: `${nursery.founder}, oprichter en kweker` },
    signature: { src: '/img/handtekening-gert-top.svg', width: 4804, height: 1700, alt: `Handtekening van ${nursery.founder}` },
  },
  guide: {
    before: 'Zo plant en verzorgt u uw rhododendrons: ',
    /** an order of substrate only; the steps under "Planten" say how */
    beforeSubstrate: 'Zo gebruikt u uw substraat: ',
    link: { text: 'lees de plantgids', href: `${routes.plantgids}#planten` },
    end: '.',
  },
  home: { text: 'Terug naar de homepage', href: routes.home },
  mock: 'Dit is een voorbeeld: er is niets verstuurd en niets betaald.',
} as const;
