// "Koop ongedaan maken" (/annuleren), the withdrawal function: every text of the page, verbatim from the approved mockup
// (annuleren.html, tools/build_annuleren.py). Nothing is sent in the port: the fields are checked and the confirmation
// shows as the mockup does. Phone numbers and routes come from content/site.ts. `{nr}`, `{email}`, `{wat}` and `{when}`
// in a text are filled in with what the visitor entered (and the moment of confirming).

import type { Rich } from '@/components/doc/RichText';
import { nbsp, sizeText } from '@/lib/format';
import { phone, routes } from '../site';

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: 'Koop ongedaan maken',
  description:
    'Toch anders besloten? Annuleer uw bestelling bij Top Rhododendrons, helemaal of voor een deel. U krijgt meteen een bevestiging per e-mail.',
} as const;

export const head = {
  crumb: 'Koop ongedaan maken',
  title: 'Koop ongedaan maken.',
  lead: 'Toch anders besloten? Hier annuleert u uw bestelling, helemaal of voor een deel. U krijgt meteen een bevestiging per e-mail.',
} as const;

/** the whole order, as it reads in the summary and in the e-mail */
export const wholeOrder = 'de hele bestelling';

export const step1 = {
  no: 'Stap 1 van 2',
  title: 'Uw bestelling.',
  nr: {
    label: 'Bestelnummer',
    hint: 'Staat in uw orderbevestiging, bijvoorbeeld TR-10423.',
    error: 'Vul uw bestelnummer in.',
  },
  email: {
    label: 'E-mailadres',
    hint: 'Waarmee u bestelde.',
    errorEmpty: 'Vul uw e-mailadres in.',
    error: 'Vul een geldig e-mailadres in.',
  },
  what: {
    legend: 'Wat wilt u annuleren?',
    options: [
      { value: 'heel', label: 'De hele bestelling' },
      { value: 'deel', label: 'Een deel' },
    ],
  },
  part: {
    label: 'Welke planten of hoeveel substraat?',
    placeholder: `Bijvoorbeeld: 2\u00a0× Nova Zembla, ${sizeText('80–100 cm')}`,
    error: 'Schrijf welke planten of hoeveel substraat u wilt annuleren.',
  },
  next: 'Verder',
} as const;

export const step2 = {
  no: 'Stap 2 van 2',
  title: 'Klopt dit?',
  rows: [
    { key: 'nr', label: 'Bestelnummer' },
    { key: 'email', label: 'E-mailadres' },
    { key: 'wat', label: 'U annuleert' },
  ],
  confirm: 'Bevestig annulering',
  back: 'Wijzig',
} as const;

export const step3 = {
  title: 'Ontvangen.',
  text: 'Uw annulering is ontvangen op {when}. Wij hebben een bevestiging gestuurd naar {email}.',
  mail: {
    caption: 'Zo ziet de e-mail eruit',
    from: { label: 'Van', value: 'Top Rhododendrons' },
    to: { label: 'Aan', value: '{email}' },
    subject: { label: 'Onderwerp', value: 'Uw annulering is ontvangen, {nr}' },
    /** a line break inside a paragraph is "\n" */
    body: [
      'Goedendag,',
      'Wij hebben uw annulering ontvangen op {when}.',
      'Bestelnummer: {nr}\nU annuleert: {wat}',
      'Heeft u al betaald, dan betalen wij u binnen 14 dagen terug.',
      `Vragen? Bel ${nbsp(phone.call.display)} of stuur een WhatsApp naar ${nbsp(phone.whatsapp.display)}.`,
      'Met vriendelijke groet,\nTop Rhododendrons',
    ],
  },
  /** the port sends nothing, so it says so (in the mockup too) */
  mock: 'Dit is een voorbeeld: er is niets verstuurd.',
} as const;

/** "Zo werkt het.": the rules as four moments on a line */
export const how = {
  title: 'Zo werkt het.',
  moments: [
    {
      title: 'Tot het rooien',
      strong: 'Planten',
      text: ' annuleert u kosteloos, de hele bestelling of een deel. Wij rooien vlak voor de afgesproken dag.',
    },
    {
      title: 'Na de levering',
      strong: 'Planten',
      text: ' hebben geen bedenktijd: het zijn levende planten. Wel geldt de aangroeigarantie van 3\u00a0maanden.',
    },
    {
      title: 'Tot 14 dagen na ontvangst',
      strong: 'Substraat',
      text: ' mag terug. U brengt het op eigen kosten naar de kwekerij in Wekerom.',
    },
    {
      title: 'Binnen 14 dagen na uw melding',
      strong: 'Uw geld terug,',
      text: ' als u al betaald had. Bij substraat mogen wij wachten tot het terug is.',
    },
  ],
  more: { text: 'Alles over annuleren en bedenktijd', href: `${routes.voorwaarden}#bedenktijd` },
  /** "Liever persoonlijk?" and the line under it */
  contact: {
    lead: 'Liever persoonlijk?',
    line: ['Bel ', { text: nbsp(phone.call.display), href: phone.call.href }, ' of stuur een ', { text: phone.whatsapp.label, href: phone.whatsapp.href, external: true }, '.'] as Rich,
  },
} as const;
