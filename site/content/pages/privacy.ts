// The privacy statement (/privacy): every text of the page, verbatim from the approved mockup (privacy.html,
// tools/build_legal.py, tools/legal_texts.py). CONCEPT: the owner approves the text. Phone, mail and
// addresses come from content/site.ts.

import { nbsp } from '@/lib/format';
import { addresses, email, nursery, phone } from '../site';
import type { LegalArticle as Article } from '@/components/legal/LegalPage';

/** the day this text last changed; the general terms have their own */
export const version = '22 december 2026';

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: 'Privacyverklaring',
  description: 'Hoe Top Rhododendrons met uw gegevens omgaat: welke gegevens, waarvoor, hoe lang, met wie, en uw rechten.',
} as const;

export const head = {
  crumb: 'Privacyverklaring',
  title: 'Privacyverklaring.',
  lead: 'Welke gegevens wij van u gebruiken, waarvoor en hoe lang. Zonder kleine lettertjes.',
  /** concept until the owner approves the text */
  version: `Versie ${version} · concept`,
} as const;

const tel = { text: nbsp(phone.call.display), href: phone.call.href };
const mail = { text: email.display, href: email.href };

/** Numbered 1, 2, … in the margin, without a word before the number. */
export const articles: Article[] = [
  {
    id: 'wie',
    title: 'Wie uw gegevens gebruikt',
    blocks: [
      `${nursery.name}, ${addresses.office.display}, KvK-nummer ${nursery.kvk}, is verantwoordelijk voor uw gegevens.`,
      ['Vragen over uw gegevens? Mail ', mail, ' of bel ', tel, '.'],
    ],
  },
  {
    id: 'welke',
    title: 'Welke gegevens wij gebruiken',
    blocks: [
      {
        list: [
          'Als u bestelt: uw naam, adres, e-mailadres en telefoonnummer, uw bestelling, de dag die u verkiest, uw opmerking, de betaalwijze en of er betaald is.',
          'Als u als bedrijf bestelt: de bedrijfsnaam, het factuuradres en, als u die invult, uw KvK- en btw-nummer.',
          'Als u een beroep doet op de garantie of een klacht meldt: uw bericht en de foto’s die u stuurt.',
          'Als u een offerte aanvraagt of contact opneemt: uw naam, bedrijf, contactgegevens en uw bericht.',
        ],
      },
      'Uw bankgegevens bij iDEAL ziet u alleen bij uw eigen bank en onze betaaldienstverlener; wij zien ze niet.',
    ],
  },
  {
    id: 'waarvoor',
    title: 'Waarvoor wij ze gebruiken',
    blocks: [
      {
        list: [
          'Om uw bestelling uit te voeren: de dag afspreken, bezorgen of klaarzetten, en u op de hoogte houden.',
          'Om de betaling af te handelen en onze administratie bij te houden, zoals de wet van ons vraagt.',
          'Om de aangroeigarantie en klachten af te handelen.',
          'Om uw vraag of offerteaanvraag te beantwoorden.',
        ],
      },
      'Wij sturen u geen reclame of nieuwsbrieven, en wij verkopen uw gegevens aan niemand.',
    ],
  },
  {
    id: 'bewaren',
    title: 'Hoe lang wij ze bewaren',
    blocks: [
      {
        list: [
          'Gegevens van bestellingen en facturen: 7 jaar, omdat de wet dat voor de administratie verlangt.',
          'Berichten en foto’s over de garantie of een klacht: tot de zaak is afgehandeld, daarna bij de bestelling.',
          'Een offerteaanvraag waar geen bestelling van komt: ten hoogste 12 maanden.',
        ],
      },
    ],
  },
  {
    id: 'delen',
    title: 'Met wie wij ze delen',
    blocks: [
      'Alleen met wie ons helpt uw bestelling uit te voeren: onze betaaldienstverlener, de partij die onze website en e-mail verzorgt, en onze boekhouder. Met hen maken wij afspraken over de veiligheid van uw gegevens.',
      'Wij bezorgen zelf, met eigen transport. Uw gegevens gaan niet naar landen buiten de Europese Unie, tenzij er passende waarborgen zijn.',
    ],
  },
  {
    id: 'browser',
    title: 'Cookies en uw browser',
    blocks: [
      'Deze website plaatst geen cookies die u volgen. Uw winkelwagen blijft op dit apparaat bewaard tot u hem leegmaakt of bestelt. Wat u bij het bestellen invult, onthoudt uw browser alleen zolang dit tabblad open is; daarna is het weg.',
      'Gaan wij ooit bezoekersstatistieken of andere cookies gebruiken, dan vragen wij eerst uw toestemming.',
    ],
  },
  {
    id: 'veilig',
    title: 'Beveiliging',
    blocks: ['De website gebruikt een beveiligde verbinding. Alleen wie uw gegevens nodig heeft voor uw bestelling, kan erbij.'],
  },
  {
    id: 'rechten',
    title: 'Uw rechten',
    blocks: [
      'U mag uw gegevens inzien, laten verbeteren of laten verwijderen, voor zover wij ze niet wettelijk moeten bewaren. U kunt ook bezwaar maken tegen het gebruik, het gebruik laten beperken, of uw gegevens in een gangbaar bestand ontvangen.',
      ['Stuur uw verzoek naar ', mail, '. Wij reageren binnen een maand.'],
    ],
  },
  {
    id: 'klacht',
    title: 'Een klacht',
    blocks: [
      [
        'Bent u niet tevreden over hoe wij met uw gegevens omgaan, laat het ons dan weten. U kunt ook een klacht indienen bij de ',
        { text: 'Autoriteit Persoonsgegevens', href: 'https://autoriteitpersoonsgegevens.nl', external: true },
        '.',
      ],
    ],
  },
  {
    id: 'wijzigingen',
    title: 'Wijzigingen',
    blocks: [`Wij passen deze verklaring aan als dat nodig is. Deze versie is van ${version}.`],
  },
];

/** The small line at the foot of the sheet. */
export const foot = `${nursery.name} · ${addresses.office.display} · KvK ${nursery.kvk} · versie ${version}`;
