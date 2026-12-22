// The general terms (/voorwaarden): every text of the page, verbatim from the approved mockup (voorwaarden.html,
// tools/build_legal.py, tools/legal_texts.py). CONCEPT: drafts from public official guidance; the owner approves, a
// lawyer's check before launch is optional. Prices, phone, mail, addresses and routes come from content/shop.ts and
// content/site.ts. The ids of the articles are linked to from other pages (#bedenktijd from the checkout and the footer).

import type { LegalArticle as Article } from '@/components/legal/LegalPage';
import { nbsp } from '@/lib/format';
import { delivery, transferDetails } from '../shop';
import { addresses, email, nursery, openingHours, phone, routes } from '../site';

/** the version of both legal texts; the privacy statement closes with it too */
export const version = '7 december 2026';

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: 'Algemene voorwaarden',
  description:
    'De algemene voorwaarden van Top Rhododendrons: prijzen, betalen, bezorgen of afhalen, annuleren, bedenktijd en de aangroeigarantie.',
} as const;

export const head = {
  crumb: 'Algemene voorwaarden',
  title: 'Algemene voorwaarden.',
  lead: 'De afspraken als u bij ons bestelt: bestellen, betalen, bezorgen of afhalen, annuleren en garantie.',
  /** concept until the owner approves the text */
  version: `Versie ${version} · concept`,
} as const;

export const bodyLabel = 'Tekst';
export const contentsTitle = 'Inhoud';
/** the link back to the contents, after the articles with `back`; not the words of the skip link ("Naar de inhoud") */
export const contentsBack = 'Terug naar Inhoud';
/** "Artikel 1" … in the margin */
export const articleLabel = 'Artikel';

const tel = { text: nbsp(phone.call.display), href: phone.call.href };
const wa = { text: nbsp(phone.whatsapp.display), href: phone.whatsapp.href, external: true };
const mail = { text: email.display, href: email.href };

const day = (name: string) => openingHours.days.find(d => d.day === name)?.hours ?? '';

export const articles: Article[] = [
  {
    id: 'wie',
    title: 'Wie wij zijn',
    blocks: [
      'Top Rhododendrons is een familiekwekerij van rhododendrons in Otterlo, sinds 2001.',
      {
        list: [
          'Kwekerij, voor afhalen en bezoek: Apeldoornseweg, Wekerom',
          `Kantoor en postadres: ${addresses.office.display}`,
          ['Telefoon: ', tel, ' · WhatsApp: ', wa, ' · E-mail: ', mail],
          `KvK-nummer: ${nursery.kvk} · btw-identificatienummer: volgt`,
          `Open: maandag tot en met vrijdag ${day('Maandag')}, zaterdag ${day('Zaterdag')}`,
        ],
      },
    ],
  },
  {
    id: 'toepassing',
    title: 'Wanneer deze voorwaarden gelden',
    blocks: [
      'Deze voorwaarden gelden voor elke bestelling bij Top Rhododendrons: via de website, per telefoon, per WhatsApp of op de kwekerij.',
      'Bestelt u als bedrijf, dan gelden ook de afspraken in artikel 10.',
    ],
  },
  {
    id: 'aanbod',
    back: true,
    title: 'Prijzen en aanbod',
    blocks: [
      `Alle prijzen zijn in euro en inclusief btw. Bezorgen kost € ${delivery.price} per bestelling, overal op het vasteland van Nederland. Afhalen op de kwekerij is gratis. Bezorgen op de Waddeneilanden spreken wij persoonlijk met u af.`,
      'Rhododendrons zijn levende planten. Bloei, kleur en vorm kunnen iets verschillen van de foto’s op de website.',
      'Staat er een duidelijke vergissing in een prijs of tekst, dan hoeft u en hoeven wij die niet na te komen. Wij nemen dan contact met u op.',
    ],
  },
  {
    id: 'bestelling',
    title: 'Uw bestelling',
    blocks: [
      'De overeenkomst komt tot stand zodra u uw bestelling plaatst met de knop “Bestellen en betalen”. U krijgt direct een bevestiging per e-mail.',
      'Is een soort of maat toch niet meer leverbaar, dan bellen wij u. U kiest dan een andere plant, of u krijgt uw geld voor die plant binnen 14 dagen terug.',
    ],
  },
  {
    id: 'betalen',
    back: true,
    title: 'Betalen',
    blocks: [
      {
        list: [
          'iDEAL | Wero: u betaalt direct bij het bestellen.',
          `Per overschrijving: u betaalt binnen 7 dagen. ${transferDetails} Wij rooien uw planten zodra uw betaling binnen is.`,
          'Bij ontvangst: u betaalt contant of met een betaalverzoek op uw telefoon, bij bezorging of bij het afhalen.',
        ],
      },
      'Bestelt u voor € 1.000 of meer en betaalt u bij ontvangst, dan vragen wij telefonisch een aanbetaling van 50%.',
    ],
  },
  {
    id: 'bezorgen',
    back: true,
    title: 'Bezorgen en afhalen',
    blocks: [
      'Wij bellen u binnen één werkdag na uw bestelling en spreken samen de dag af. Bij uw bestelling kunt u een dag kiezen die u goed uitkomt; dat is een voorkeur, de dag zelf spreken wij telefonisch af.',
      'Wij bezorgen met eigen transport op werkdagen, niet op feestdagen. Op de afgesproken dag noemen wij het dagdeel; de chauffeur belt ongeveer een half uur voor aankomst. Zorgt u ervoor dat iemand thuis is en dat de plek goed bereikbaar is.',
      `Afhalen kan op de kwekerij aan de Apeldoornseweg in Wekerom, maandag tot en met vrijdag ${day('Maandag')} en zaterdag ${day('Zaterdag')}, op de afgesproken dag.`,
      'Een bestelling van alleen substraat bezorgen wij niet; die haalt u af op de kwekerij, in elke hoeveelheid, ook los in uw aanhanger. Bestelt u planten met bezorging, dan komt het substraat mee.',
      'Wij rooien uw planten vlak voor de levering. Meestal bezorgen wij binnen een week of ligt uw bestelling binnen een week klaar. Bij vorst of veel regen kan de dag schuiven; dan bellen wij u.',
      'De planten zijn voor uw rekening en risico vanaf het moment dat u ze ontvangt.',
    ],
  },
  {
    id: 'bedenktijd',
    back: true,
    title: 'Annuleren en bedenktijd',
    blocks: [
      [
        'Wij rooien uw planten vlak voor de afgesproken dag. Tot dat moment kunt u uw bestelling kosteloos annuleren, helemaal of voor een deel. Laat het ons zo vroeg mogelijk weten: via ',
        { text: 'Koop ongedaan maken', href: routes.annuleren },
        ', per e-mail (',
        mail,
        '), per WhatsApp of telefonisch.',
      ],
      'Planten zijn levend en gaan zonder goede verzorging snel achteruit. Daarom geldt voor planten geen bedenktijd (artikel 6:230p, onder f, van het Burgerlijk Wetboek): na de levering kunt u de koop van planten niet zonder opgave van reden ongedaan maken. Is er iets mis met een plant, dan gelden uw wettelijke rechten en de aangroeigarantie gewoon.',
      'Voor substraat heeft u 14 dagen bedenktijd vanaf de dag dat u het ontvangt. In die tijd kunt u de koop zonder opgave van reden ongedaan maken: laat het ons weten op een van de manieren hierboven. U mag ook het modelformulier hieronder gebruiken.',
      'U brengt het substraat terug naar de kwekerij in Wekerom; de kosten daarvan zijn voor u. Is het substraat gebruikt of vermengd, dan mogen wij de waardevermindering verrekenen.',
      'Heeft u al betaald, dan betalen wij u binnen 14 dagen na uw melding terug. Bij substraat mogen wij wachten tot wij het terug hebben.',
    ],
  },
  {
    id: 'garantie',
    title: 'Aangroeigarantie',
    blocks: [
      'Koopt u als particulier, dan krijgt u drie maanden aangroeigarantie na levering: slaat een rhododendron niet aan, dan vervangen wij hem kosteloos door een plant van dezelfde soort en maat.',
      [
        'Wat de garantie inhoudt en wat wij daarvoor van u vragen, staat in de ',
        { text: 'garantievoorwaarden', href: routes.garantie },
        '. De garantie geldt naast uw wettelijke rechten en beperkt die niet.',
      ],
    ],
  },
  {
    id: 'klachten',
    back: true,
    title: 'Klachten en uw wettelijke rechten',
    blocks: [
      'Bekijk de planten als u ze ontvangt. Klopt er iets niet, meld het ons dan zo snel mogelijk, met een paar foto’s. Meldt u het binnen twee maanden nadat u het ontdekte, dan is dat op tijd.',
      'Voldoet een plant bij levering niet aan wat u mocht verwachten, dan heeft u op grond van de wet recht op kosteloze vervanging, en als dat niet mogelijk is op prijsvermindering of ontbinding.',
      'Wij reageren binnen twee werkdagen en zoeken samen met u een oplossing.',
    ],
  },
  {
    id: 'zakelijk',
    title: 'Bestellen als bedrijf',
    blocks: [
      'Bestelt u als bedrijf, dan krijgt u een factuur op naam van uw bedrijf. Daarvoor vragen wij de bedrijfsnaam en het factuuradres, en zo nodig uw KvK- en btw-nummer.',
      'Controleer de planten bij ontvangst en meld het binnen 8 dagen als er iets niet klopt.',
      'De aangroeigarantie en de bedenktijd gelden niet voor zakelijke kopers.',
      'Voor 25 planten of meer, of voor betaling op rekening, maken wij een offerte. Wat daarin staat, gaat voor deze voorwaarden.',
    ],
  },
  {
    id: 'aansprakelijkheid',
    title: 'Aansprakelijkheid',
    blocks: [
      'Gaat er bij ons iets mis, dan zijn wij aansprakelijk voor de schade die daar rechtstreeks uit volgt, tot ten hoogste het bedrag van uw bestelling. Dat geldt niet bij opzet of grove nalatigheid, en het beperkt nooit uw rechten als consument volgens de wet.',
    ],
  },
  {
    id: 'privacy',
    title: 'Uw gegevens',
    blocks: [
      [
        'Wij gebruiken uw gegevens alleen voor uw bestelling, de levering, de betaling en de garantie. Hoe wij dat doen, staat in onze ',
        { text: 'privacyverklaring', href: routes.privacy },
        '.',
      ],
    ],
  },
  {
    id: 'recht',
    back: true,
    title: 'Geschillen',
    blocks: [
      ['Komen wij er samen niet uit, laat het ons dan eerst weten (', mail, '); wij zoeken altijd eerst een oplossing met u.'],
      'Op elke bestelling is het Nederlands recht van toepassing. Een geschil kan worden voorgelegd aan de bevoegde rechter.',
    ],
  },
];

/** The appendix after the articles: the model form for withdrawal; the last line of the contents, without a number. */
export const appendix = {
  id: 'modelformulier',
  label: 'Bijlage',
  title: 'Modelformulier voor herroeping',
  back: true,
  intro: 'Dit formulier alleen invullen en terugsturen als u de overeenkomst wilt herroepen.',
  lines: [
    `Aan: ${nursery.name}, ${addresses.office.display}, ${email.display}`,
    'Ik/Wij (*) deel/delen (*) u hierbij mede dat ik/wij (*) onze overeenkomst betreffende de verkoop van de volgende goederen herroep/herroepen (*):',
    'Besteld op (*) / Ontvangen op (*):',
    'Naam consument(en):',
    'Adres consument(en):',
    'Handtekening consument(en) (alleen wanneer dit formulier op papier wordt ingediend):',
    'Datum:',
  ],
  note: '(*) Doorhalen wat niet van toepassing is.',
} as const;

/** The small line at the foot of the sheet. */
export const foot = `${nursery.name} · ${addresses.office.display} · KvK ${nursery.kvk} · versie ${version}`;
