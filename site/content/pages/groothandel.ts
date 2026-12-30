// The wholesale page (/groothandel): every text of the page, verbatim from the approved mockup (groothandel.html,
// tools/build_groothandel.py and build_groothandel_d.py). Variety names, ranges and photos: content/varieties.ts; the
// delivery price: content/shop.ts; phone, field address and routes: content/site.ts.
// Business terms await the owner (docs/b2b-besluiten-2026-11-26.md).

import { nbsp } from '@/lib/format';
import { delivery } from '../shop';
import { addresses, phone, routes } from '../site';
import type { RichText } from './home';

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: 'Groothandel rhododendrons van de kweker',
  description:
    'Groothandel in rhododendrons, rechtstreeks van de kweker in Otterlo. Zeven soorten, 40 tot 225 cm, vers gerooid met kluit. Vraag een offerte aan.',
};

/** the id of the request form's section; the head's button and the phone bar lead to it */
export const formId = 'offerte';

export const head = {
  crumb: 'Groothandel',
  /** one line per sentence */
  title: ['Groothandel in rhododendrons.', 'Rechtstreeks van de kweker.'],
  photo: { src: '/img/gh-truck.webp', alt: 'Vrachtwagen van Top Rhododendrons op een polderweg' },
  /** keep: words that stay on one line */
  lead: {
    before: 'Groothandel voor hoveniers, tuinarchitecten, gemeenten en projectontwikkelaars: rhododendrons per partij, ',
    keep: 'vers gerooid',
    after: ' en met kluit.',
  },
  cta: 'Vraag een offerte aan',
} as const;

export const get = {
  title: 'U koopt bij de kweker zelf.',
  rows: [
    { term: 'Partij', text: 'Vanaf 25 planten krijgt u een partijprijs. Hoe groter de partij, hoe lager de prijs per plant.' },
    { term: 'Rooien', text: 'Pas vlak voor de levering, met kluit.' },
    {
      term: delivery.label,
      text: `Met eigen transport door heel Nederland, vanaf €\u00a0${delivery.price}. Bij grotere partijen staat de bezorgprijs in de offerte.`,
    },
    { term: delivery.pickupLabel, text: 'Gratis met uw eigen transport, op ons veld in Wekerom.' },
    { term: 'Betalen', text: 'Zakelijk op factuur.' },
    { term: 'Plantenpaspoort', text: 'Bij elke partij.' },
  ],
} as const;

export const steps = {
  title: 'Van aanvraag tot levering, in vier stappen.',
  items: [
    { title: 'Aanvragen', text: 'U stuurt ons de soorten, maten en aantallen, en de week waarin u de planten nodig heeft.' },
    { title: 'Offerte', text: 'U krijgt binnen één werkdag een offerte met de prijs per soort en maat, exclusief btw.' },
    { title: 'Afspreken', text: 'Na uw akkoord kiezen wij samen de dag van bezorgen of afhalen.' },
    { title: 'Ontvangen', text: 'Wij rooien vlak voor de levering. U krijgt de planten bezorgd, of u haalt ze zelf af.' },
  ],
} as const;

export const sorts = {
  title: ['Zeven soorten rhododendrons,', 'van 40 tot 225\u00a0cm.'],
  lead: 'Alle planten groeien in de volle grond. Welke maten er zijn, verschilt per soort.',
  /** under each card instead of a price: this page shows none */
  range: (min: number, max: number) => `${min} tot ${max}\u00a0cm`,
  large: {
    title: 'Grote maten',
    text: 'Voor projecten die meteen volume vragen, hebben wij ook grote maten, van 120 tot 225\u00a0cm. Die leveren wij op aanvraag. U kunt ze zelf uitzoeken op ons veld.',
  },
  more: { label: 'Alle maten en prijzen', href: routes.assortiment },
} as const;

export const faq: { title: string; columns: { question: string; answer: RichText }[][] } = {
  title: 'Veelgestelde vragen.',
  columns: [
    [
      {
        question: 'Kan ik de planten vooraf bekijken?',
        answer: [
          'Ja. U bent welkom op ons veld aan de ',
          { text: 'Apeldoornseweg in Wekerom', href: addresses.field.href },
          ', ook zonder afspraak. Wij zijn open van maandag tot en met vrijdag van 08:00 tot 17:00 uur en op zaterdag van 09:00 tot 13:00 uur.',
        ],
      },
      {
        question: 'Welke garantie krijg ik op een partij?',
        answer: [
          'U krijgt de soort en de maat die u bestelt: gezonde planten, vers gerooid en met een stevige kluit. Controleer de partij bij ontvangst. Klopt er iets niet, meld het dan binnen 8 dagen; wij vervangen de planten. De ',
          { text: 'aangroeigarantie', href: routes.garantie },
          ' op deze site geldt voor particuliere kopers.',
        ],
      },
    ],
    [
      {
        question: 'Kan ik ook een klein aantal bestellen?',
        answer: [
          'Ja. U bestelt vanaf 1 plant, gewoon ',
          { text: 'via de site', href: routes.assortiment },
          '. Een offerte maken wij vanaf 25 planten.',
        ],
      },
      { question: 'Bezorgt u ook buiten Nederland?', answer: ['Nee, wij bezorgen alleen in Nederland. Afhalen in Wekerom kan wel.'] },
    ],
  ],
};

const call = { text: nbsp(phone.call.display), href: phone.call.href };

export const quote = {
  title: 'Vraag een offerte aan.',
  intro: {
    before:
      'Vertel ons wat u nodig heeft. U krijgt een offerte met de prijs per soort en maat, rechtstreeks van de kwekerij. Minder dan 25 planten nodig? Die bestelt u ',
    link: { text: 'direct via de site', href: routes.assortiment },
    after: '.',
    call: 'Of bel',
    phone: call,
  },
  optional: '(optioneel)',
  fields: {
    bedrijf: { label: 'Bedrijfsnaam', error: 'Vul uw bedrijfsnaam in.' },
    naam: { label: 'Uw naam', error: 'Vul uw naam in.' },
    email: { label: 'E-mailadres', error: 'Vul een geldig e-mailadres in.' },
    soorten: {
      label: 'Soorten, maten en aantallen',
      hint: 'Bijvoorbeeld: 40 × Nova Zembla, 60–80 cm. Weet u het nog niet precies? Een schatting is genoeg.',
      error: 'Vul in welke soorten u zoekt en hoeveel planten.',
    },
    tel: { label: 'Telefoonnummer', hint: 'Handig als wij een vraag hebben over uw aanvraag.' },
    week: { label: 'Gewenste levering', hint: 'Bijvoorbeeld: week 12, of maart.' },
    wijze: {
      label: 'Bezorgen of afhalen',
      options: [
        { value: 'bezorgen', label: 'Bezorgen in Nederland' },
        { value: 'afhalen', label: 'Afhalen in Wekerom' },
      ],
      error: 'Kies bezorgen of afhalen.',
    },
    plaats: { label: 'Plaats van levering' },
  },
  send: 'Verstuur aanvraag',
  sending: 'Bezig met verzenden…',
  privacy: {
    before: 'Wij gebruiken uw gegevens alleen om uw aanvraag te beantwoorden. Lees onze ',
    link: { text: 'privacyverklaring', href: routes.privacy },
    after: '.',
  },
  done: {
    title: 'Uw aanvraag is ontvangen.',
    text: 'U krijgt binnen één werkdag een offerte per e-mail. Hebben wij eerst een vraag, dan bellen of mailen wij u.',
    call: 'Liever meteen overleggen? Bel',
    phone: call,
    /** the port sends nothing, so it says so; goes when the form is connected (MIGRATION.md) */
    mock: 'Dit is een voorbeeld: er is niets verstuurd.',
  },
} as const;
