// The homepage: every text, verbatim from the approved mockup (index.html), and the norms of its hedge calculator.
// Prices and sizes come from content/varieties.ts, delivery and btw from content/shop.ts, contacts from content/site.ts.

import { addCopy, delivery, guarantee } from '../shop';
import { addresses, nursery, phone, routes } from '../site';

/** A paragraph with links inside it. */
export type RichText = (string | { text: string; href: string })[];

export const hero = {
  photo: {
    src: '/img/hero-field.jpg',
    /** the middle of the same photo, for a phone: 858 px of its 2048, from 595 (components/LeadPhoto.tsx) */
    phone: '/img/hero-field-telefoon.jpg',
    /** the same photo at 32 px, seen for a moment while it loads */
    soft: 'data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAABQBQCdASogABIAPtFYpEuoJSOhsAgBABoJZQCsACHhNQo/qB2kflDNJvsUlgV1adIWUAAA/XjwNqFS1OUBhpX9aeWAQO/NDi3htx3wTHLj85GI4lE0TCb4KVtOMLLvTHWfCRAuqlledDc07lKeNWAPyX5y7cvNMgCzrEg9edT6zJIgjG6Fpl8cvKFic2P6rhapQqnIme/jDLSweJ1PD2NmE7vUoXa6McsBZESVLK7dLLb/Q5ICIs4peFK1JQS1o5T3T2hTAAA=',
    alt: 'Ons rhododendronveld in Wekerom, in bloei',
  },
  /** the heading breaks by meaning: the second part stays together, the third starts its own line */
  title: ['Rhododendrons', 'die aanslaan.', 'Met aangroeigarantie.'],
  lead: ['Rechtstreeks van onze familiekwekerij in Otterlo,', 'sinds 2001.'],
  cta: { label: 'Bekijk de planten', href: '#assortiment' },
  link: { label: 'Groothandel', href: routes.groothandel },
} as const;

export const why = {
  title: ['Wij kweken alleen rhododendrons.', 'Dat merkt u aan elke plant.'],
  /** tail: the last words stay on one line */
  reasons: [
    {
      title: 'Sterk wortelstelsel uit veenrijke bodem',
      text: 'Onze rhododendrons groeien in de volle grond op veenrijke bodem: de basis om in uw tuin',
      tail: 'goed aan te slaan.',
    },
    {
      title: 'Vers gerooid voor uw levering',
      text: 'Wij stemmen bezorging of afhaal af op uw planning en rooien uw planten pas vlak daarvoor, met kluit.',
      tail: '',
    },
    {
      title: 'Bezorgd of zelf uitzoeken',
      text: 'Wij bezorgen met eigen transport door heel Nederland. Of kies uw planten zelf uit in Wekerom,',
      tail: 'ook zonder afspraak.',
    },
  ],
  factsLabel: 'Feiten',
  facts: [
    { figure: '10.000', label: 'planten op voorraad' },
    { figure: 'Sinds 2001', label: 'familiekwekerij in Otterlo' },
    { figure: '7 soorten', label: 'van 40 tot 225\u00a0cm' },
    { figure: 'Vanaf 1\u00a0plant', label: 'geen minimumbestelling' },
  ],
} as const;

export const assortment = {
  title: 'Zeven soorten uit eigen kweek.',
  /** the lead breaks only between the two sentences */
  lead: ['Van 40 tot 225\u00a0cm, afhankelijk van de soort.', 'U\u00a0bestelt vanaf 1\u00a0plant.'],
  substrate: {
    line: 'Voor het plantgat',
    priceLead: 'per zak',
    note: '40 liter, ook los te koop',
    footLead: 'Ook los te koop:',
    footPrice: (price: string) => `, ${price} per zak van 40\u00a0liter`,
  },
  more: { label: 'Alle maten en prijzen', href: routes.assortiment },
} as const;

export const planting = {
  title: ['Planten kan', 'het hele jaar.'],
  months: [
    { letter: 'J', short: 'jan', name: 'januari' },
    { letter: 'F', short: 'feb', name: 'februari' },
    { letter: 'M', short: 'mrt', name: 'maart' },
    { letter: 'A', short: 'apr', name: 'april' },
    { letter: 'M', short: 'mei', name: 'mei' },
    { letter: 'J', short: 'jun', name: 'juni' },
    { letter: 'J', short: 'jul', name: 'juli' },
    { letter: 'A', short: 'aug', name: 'augustus' },
    { letter: 'S', short: 'sep', name: 'september' },
    { letter: 'O', short: 'okt', name: 'oktober' },
    { letter: 'N', short: 'nov', name: 'november' },
    { letter: 'D', short: 'dec', name: 'december' },
  ],
  /** the line for the month we are in (1–12) */
  nowLead: (month: string) => `Nu, in ${month}:`,
  nowText: (month: number) =>
    month >= 11 || month <= 2
      ? 'planten kan, zolang de grond niet bevroren is.'
      : month === 3
        ? 'het beste moment om te planten.'
        : month === 4
          ? 'het beste moment om te planten. Cunningham’s White bloeit al.'
          : month <= 6
            ? 'de rhododendrons bloeien. Planten kan ook nu.'
            : month <= 8
              ? 'planten kan; geef bij droog weer ruim water.'
              : 'het beste moment om te planten.',
  /** bars of the calendar: first month and the month after the last (1–13); light = possible or starting */
  rows: [
    {
      label: 'Planten',
      bars: [
        { from: 1, to: 13, light: true },
        { from: 3, to: 5, light: false },
        { from: 9, to: 11, light: false },
      ],
    },
    {
      label: 'Bloei',
      bars: [
        { from: 4, to: 5, light: true },
        { from: 5, to: 7, light: false },
      ],
    },
  ],
  caption: ['Planten: het best in maart–april en september–oktober.', 'Bloei: mei–juni; Cunningham’s White al in april.'],
  more: { label: 'De hele kalender in de plantgids', href: `${routes.plantgids}#jaar` },
} as const;

/** The planting norms of the calculator (a guideline, docs/normen-haag.md; provisional until the owner confirms),
 *  one value per size slot of content/varieties.ts. */
export const norms = {
  /** plants per metre of a hedge in one row */
  perMetre: [2, 2, 1.5, 1, 1],
  /** plants per square metre of a group or border */
  perSquareMetre: [3, 3, 2, 1, 1],
  limits: { min: 1, length: 200, bed: 50 },
} as const;

type Shape = 'rond' | 'recht';

export const calculator = {
  title: ['Hoeveel planten', 'voor uw'],
  kind: { haag: 'haag', groep: 'groep', border: 'border' },
  intro: 'Vul de maten in en kies soort en hoogte. U ziet meteen hoeveel planten u nodig heeft en wat het kost.',
  modeLegend: 'Wat wilt u planten?',
  modes: [
    { id: 'haag', label: 'Haag' },
    { id: 'border', label: 'Groep of border' },
  ],
  shapeLegend: 'Vorm',
  shapes: [
    { id: 'rond', label: 'Rond' },
    { id: 'recht', label: 'Rechthoekig' },
  ],
  unit: 'm',
  fields: {
    length: 'Lengte van de haag',
    diameter: 'Doorsnede',
    bedLength: 'Lengte',
    bedWidth: 'Breedte',
    less: (label: string) => `${label}: één meter minder`,
    more: (label: string) => `${label}: één meter meer`,
  },
  /** an example in the empty field (owner, 22 Dec: the calculator starts empty) */
  examples: { length: 'bijv. 12', diameter: 'bijv. 3', bedLength: 'bijv. 4', bedWidth: 'bijv. 3' },
  measuresLabel: 'Lengte en breedte',
  lengthHint: 'Van 1 tot 200 meter, ook halve meters.',
  bedHint: 'Van 1 tot 50 meter, ook halve meters.',
  ovalHint: 'Ovaal? Neem als doorsnede het gemiddelde van lengte en breedte.',
  areaUnit: 'm²',
  varietyLegend: 'Soort',
  sizeLegend: 'Hoogte bij levering, prijs per plant',
  /** before a variety is chosen: the price depends on it */
  sizeLegendOpen: 'Hoogte bij levering',
  sizeNote: (min: number, max: number) =>
    `U krijgt planten van ${min} tot ${max}\u00a0cm hoog, gemeten vanaf de bovenkant van de kluit.`,
  sizeNoteOpen: 'De hoogte wordt gemeten vanaf de bovenkant van\u00a0de\u00a0kluit.',
  substrateLegend: 'Tuinturf-substraat',
  substrateYes: 'Ja, erbij',
  substrateNo: 'Nee, niet nodig',
  substrateHint: (bag: string, price: string) => ({
    before: `1 zak van ${bag} per plant, ${price} per zak. Is uw grond niet van zichzelf zuur en humusrijk, dan is substraat een voorwaarde voor de `,
    link: 'aangroeigarantie',
    after: '.',
  }),
  guaranteeHref: routes.garantie,

  /* the result sheet, complete from the start (owner, 22 Dec): what is not chosen yet is a dash */
  titleOpen: { haag: 'Uw haag', groep: 'Uw ronde groep', border: 'Uw border' },
  choose: { both: 'Kies soort en hoogte', size: 'kies de hoogte', variety: 'kies de soort' },
  dash: '—',
  /** what a screen reader hears for a dash */
  unknown: { plants: 'aantal planten nog niet bekend', bags: 'aantal zakken substraat nog niet bekend', each: 'prijs per plant nog niet bekend', sum: 'nog niet bekend' },
  /** in the place of the button: what is still open, in the order of the form */
  open: { length: 'lengte', diameter: 'doorsnede', bedLength: 'lengte', bedWidth: 'breedte', variety: 'soort', size: 'hoogte' },
  openLead: 'Nog te kiezen:',
  between: (min: string, max: string) => (min === max ? min : `${min} tot ${max}`),
  byHeight: ', afhankelijk van de hoogte',
  titleHedge: (length: string) => `Uw haag van ${length} meter`,
  titleBed: (shape: Shape, area: string) => `Uw ${shape === 'rond' ? 'ronde groep' : 'border'} van ${area} m²`,
  normLead: { haag: 'Richtlijn voor één rij', groep: 'Richtlijn voor een groep', border: 'Richtlijn voor een border' },
  perMetre: (n: string, one: boolean) => `${n} ${one ? 'plant' : 'planten'} per meter`,
  perSquareMetre: (n: string, one: boolean) => `${n} ${one ? 'plant' : 'planten'} per m²`,
  apart: (cm: number) => `, ongeveer ${cm === 100 ? '1\u00a0meter' : `${cm}\u00a0cm`} uit elkaar`,
  denser: (kind: string) => `Dichter geplant groeit de ${kind} sneller dicht.`,
  guide: { label: 'Zo plant en snoeit u een haag', href: `${routes.plantgids}#haag` },
  plantWord: (n: number) => (n === 1 ? 'plant' : 'planten'),
  bagWord: (n: number) => (n === 1 ? 'zak' : 'zakken'),
  eachPlant: (price: string) => `${price} per plant`,
  substrateLine: 'substraat',
  eachBag: (price: string, bag: string) => `${price} per zak van ${bag}`,
  total: 'Totaal',
  add: addCopy.add,
  added: addCopy.added,
  addedStatus: addCopy.status,
  info: {
    delivery: { label: delivery.label, text: delivery.short.replace('€ ', '€\u00a0').replace('een week', 'een\u00a0week') },
    pickup: { label: delivery.pickupLabel, text: delivery.pickupShort },
    larger: {
      label: 'Grotere maten',
      before: (max: number) => `Tot ${max}\u00a0cm, op aanvraag:`,
      /** before a variety is chosen: above the sizes of the shop */
      open: (max: number) => `Boven ${max}\u00a0cm, op aanvraag:`,
      /** a variety that does not come larger than the sizes of the shop */
      none: (max: number) => `Deze soort leveren wij tot ${max}\u00a0cm.`,
      whatsapp: { label: phone.whatsapp.label, href: phone.whatsapp.href },
      middle: 'of bel',
      call: { label: phone.call.display, href: phone.call.href },
    },
  },
  /** the result in one sentence for a screen reader, after a change */
  said: (p: { plants: number; variety: string; min: number; max: number; what: string; bags: number; total: string }) =>
    `${p.plants} ${p.plants === 1 ? 'plant' : 'planten'} ${p.variety}, ${p.min} tot ${p.max} centimeter, voor ${p.what}${
      p.bags ? `, met ${p.bags} ${p.bags === 1 ? 'zak' : 'zakken'} substraat` : ', zonder substraat'
    }, samen ${p.total}.`,
  saidHedge: (length: string) => `een haag van ${length} meter`,
  saidBed: (shape: Shape, area: string) => `een ${shape === 'rond' ? 'ronde groep' : 'border'} van ${area} vierkante meter`,
  mini: 'Bekijk de berekening',
} as const;

export const founder = {
  title: ['Slaat een plant niet aan?', 'Dan krijgt u een nieuwe.'],
  ask: 'Advies van de kwekerij.',
  askText: 'Over een soort, de maat of de garantie: bel of app ons.',
  guaranteeTitle: `${guarantee.short}.`,
  guaranteeText:
    'Dezelfde soort en maat, kosteloos bezorgd of klaargezet in Wekerom. De oorzaak hoeft u niet aan te tonen: een paar foto’s volstaan.',
  more: { label: 'Lees de voorwaarden', href: routes.garantie },
  portrait: {
    alt: 'Gert Top, oprichter en kweker van Top Rhododendrons',
    wide: { src: '/img/owner-portrait-ext.webp', width: 1580, height: 1418 },
    phone: { src: '/img/fd-podpis-bust.webp', width: 1440, height: 1718 },
  },
  signature: { src: '/img/handtekening-gert-top.svg', width: 4804, height: 1700, alt: 'Handtekening van Gert Top' },
  captionName: nursery.founder,
  captionRole: ', oprichter en kweker',
} as const;

export const steps = {
  title: ['Van ons veld naar uw tuin,', 'in vier stappen.'],
  /** an example photo (img/gen/README.md in the mockup); the nursery's own field photo replaces it */
  photo: { src: '/img/gen/veld-L2.webp', width: 2400, height: 1600, alt: 'Bloeiende rhododendrons op het veld' },
  items: [
    { title: 'Kiezen', text: 'Soort, maat en aantal. Bij elke soort staan alle maten met hun prijs.' },
    { title: 'Bestellen', text: 'Online of per telefoon. U\u00a0betaalt met iDEAL, per overschrijving of bij ontvangst.' },
    { title: 'Afspreken', text: 'Samen kiezen we de dag van bezorgen of afhalen, wanneer het u\u00a0uitkomt.' },
    { title: 'Ontvangen', text: `Bezorgd of afgehaald. Bezorgen kost €\u00a0${delivery.price} per bestelling; afhalen is gratis.` },
  ],
  /** under the last step: where to pick up */
  pickup: { label: 'Afhalen:', link: { label: addresses.field.display, href: addresses.field.href } },
} as const;

export const faq = {
  title: 'Veelgestelde vragen.',
  /** two stacks of two from 861 px */
  columns: [
    [
      {
        question: 'Groeit een rhododendron in mijn grond?',
        answer: [
          'Rhododendrons willen zure, losse grond met veel humus. Zandgrond en veengrond zijn goed. Op zware klei plant u op een verhoogd bed, op kalkrijke grond in een verhoogd bed van zure grond of substraat. Meer daarover in de ',
          { text: 'plantgids', href: `${routes.plantgids}#grond` },
          '.',
        ] as RichText,
      },
      {
        question: 'Zon of schaduw: waar staat hij het best?',
        answer: [
          'Het liefst in lichte halfschaduw, uit de wind. Nova Zembla, Catawbiense Grandiflorum, Catawbiense Boursault en Roseum Elegans verdragen ook volle zon, als de grond niet uitdroogt. Ponticum en Ponticum Roseum staan ook goed in de schaduw.',
        ] as RichText,
      },
    ],
    [
      {
        question: 'Heb ik substraat nodig?',
        answer: [
          'Is uw grond al zuur en humusrijk, dan niet. Anders mengt u de grond uit het plantgat met zuur substraat, zoals ons ',
          { text: 'tuinturf-substraat', href: routes.substraat },
          '; reken op 1\u00a0zak van 40\u00a0liter per plant. Dat is dan ook een voorwaarde voor de ',
          { text: 'aangroeigarantie', href: routes.garantie },
          '.',
        ] as RichText,
      },
      {
        question: 'Kan ik mijn bestelling nog annuleren?',
        answer: [
          'Ja, kosteloos, tot wij rooien, vlak voor de afgesproken dag; helemaal of voor een deel. Na de levering geldt voor planten geen bedenktijd: het zijn levende planten. Annuleren doet u via ',
          { text: 'Koop ongedaan maken', href: routes.annuleren },
          ', per e-mail of telefonisch.',
        ] as RichText,
      },
    ],
  ],
} as const;
