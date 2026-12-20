// The guarantee page (/garantie): every text of the page, verbatim from the approved mockup (garantie.html,
// tools/build_garantie4.py). The conditions of the document are also the text of the pdf (scripts/build-garantie-pdf.mjs
// builds it from this page). DRAFT: the owner confirms it and a lawyer checks it. Phone, mail, addresses and routes come
// from content/site.ts; the pdf's address from routes.garantiePdf.

import type { Rich } from '@/components/doc/RichText';
import { nbsp } from '@/lib/format';
import { addresses, email, nursery, phone, routes } from '../site';

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: 'Aangroeigarantie',
  description:
    'Slaat een plant niet aan? 3 maanden aangroeigarantie na levering: dezelfde soort en maat, kosteloos bezorgd of klaargezet. Een paar foto’s volstaan.',
} as const;

export const head = {
  crumb: 'Aangroeigarantie',
  /** one block per sentence */
  title: ['Slaat een plant niet aan?', 'Dan krijgt u een nieuwe.'],
  lead: {
    strong: '3 maanden aangroeigarantie na levering',
    rest:
      ', bovenop uw wettelijke rechten. Dezelfde soort en maat, kosteloos bezorgd of voor u klaargezet. De oorzaak hoeft u niet aan te tonen: een paar foto’s volstaan.',
  },
} as const;

/** The plant label with the seal (the card beside the document; the whole page on the phone). */
export const label = {
  brand: 'Top Rhododendrons',
  name: 'Aangroeigarantie',
  seal: {
    aria: 'Zegel: Top Rhododendrons, Otterlo, sinds 2001. 3 maanden aangroeigarantie',
    top: 'TOP RHODODENDRONS',
    bottom: 'OTTERLO · SINDS 2001',
    figure: '3',
    unit: 'maanden',
  },
  shortLabel: 'De garantie in het kort',
  short: [
    { strong: '3 maanden', rest: ' na levering' },
    { strong: 'Zelfde soort en maat', rest: ' als vervanging' },
    { strong: 'Kosteloos', rest: ' bezorgd of klaargezet' },
    { strong: 'Foto’s volstaan', rest: ', u hoeft niets aan te tonen' },
  ],
  pdf: {
    label: 'Alle voorwaarden als pdf',
    href: routes.garantiePdf,
    /** the name the file gets when it is saved */
    fileName: 'Aangroeigarantie Top Rhododendrons.pdf',
  },
} as const;

/** The contacts under the label (phone only). */
export const help = {
  title: 'Gaat een plant achteruit?',
  text: 'Stuur ons een paar foto’s.',
  ways: [
    { term: phone.whatsapp.label, text: nbsp(phone.whatsapp.display), href: phone.whatsapp.href, external: true },
    { term: phone.call.label, text: nbsp(phone.call.display), href: phone.call.href, external: false },
    { term: 'E-mail', text: email.display, href: email.href, external: false },
  ],
} as const;

const whatsapp = { text: nbsp(phone.whatsapp.display), href: phone.whatsapp.href, external: true };
const mail = { text: email.display, href: email.href };
const field = { text: 'Apeldoornseweg in Wekerom', href: addresses.field.href, external: true };

/** The document "Garantievoorwaarden": a title, a subtitle, eight articles, the issuer. */
export const doc = {
  id: 'voorwaarden',
  title: 'Garantievoorwaarden',
  sub: 'Aangroeigarantie van drie maanden op rhododendrons',
  articleLabel: 'Artikel',
  articles: [
    {
      title: 'De garantie',
      body: [
        'Slaat een rhododendron binnen drie maanden na levering niet aan, dan vervangen wij hem kosteloos door een plant van dezelfde soort en maat. Deze garantie geldt naast uw wettelijke rechten en beperkt die niet.',
      ],
    },
    {
      title: 'Toepassing',
      body: [
        'De garantie geldt voor rhododendrons die u als particulier bij ons koopt en in de volle grond plant, bezorgd in Nederland of afgehaald op de kwekerij. Een plant is niet aangeslagen als hij afsterft, of in het groeiseizoen niet meer uitloopt.',
      ],
    },
    {
      title: 'Wat wij van u vragen',
      body: [
        [
          'U plant de rhododendron binnen 14\u00a0dagen na ontvangst en houdt de kluit tot dan vochtig. Het plantgat heeft zure, humusrijke en goed doorlatende grond. Is uw grond dat niet van zichzelf, dan mengt u de grond uit het plantgat met zuur substraat: ons ',
          { text: 'tuinturf-substraat', href: routes.substraat },
          ' of een ander substraat voor rhododendrons. Op zware klei plant u op een verhoogd bed. U plant niet dieper dan de bovenkant van de kluit, en u geeft water in droge periodes, vooral in de eerste zomer. Kleine, onbedoelde fouten bij de verzorging rekenen wij u niet aan.',
        ],
      ],
    },
    {
      title: 'Uitsluitingen',
      body: [
        'De garantie geldt niet als vaststaat dat de plant niet is aangeslagen door:',
        {
          letters: [
            'vorst die strenger is dan de vermelde winterhardheid;',
            'langdurig staand water op de plantplek;',
            'vraat of schade door dieren;',
            'mechanische schade of vandalisme;',
            'verplanten na de eerste aanplant, of planten in grond die niet zuur is en niet met substraat is verbeterd.',
          ],
        },
      ],
    },
    {
      title: 'Melding',
      body: [
        [
          'Gaat een plant achteruit, meld het dan zo snel mogelijk, zodat wij eerst kunnen kijken of hij te redden is. Stuur per WhatsApp (',
          whatsapp,
          ') of ',
          { nb: 'e-mail' },
          ' (',
          mail,
          ') twee of drie foto’s van de plant en de plantplek, met uw bestelnummer. U hoeft de oorzaak niet aan te tonen.',
        ],
      ],
    },
    {
      title: 'Beoordeling',
      body: [
        'U ontvangt binnen twee werkdagen een reactie en binnen 14\u00a0dagen ons besluit. Twijfelen wij, dan komen wij eerst kijken, zonder kosten voor u.',
      ],
    },
    {
      title: 'Vervanging',
      body: [
        [
          'De nieuwe plant wordt kosteloos bezorgd in het eerstvolgende geschikte plantseizoen, of op uw verzoek klaargezet op de kwekerij aan de ',
          field,
          '. De oude plant hoeft u niet terug te sturen. Is de soort of maat niet meer leverbaar, dan kiest u een andere soort in dezelfde maat, of terugbetaling van de koopprijs.',
        ],
      ],
    },
    {
      title: 'Uw wettelijke rechten',
      body: [
        'Voldoet een plant bij levering niet aan wat u mocht verwachten, dan heeft u op grond van de wet kosteloos recht op vervanging, en als dat niet mogelijk is op prijsvermindering of ontbinding. Deze garantie doet daar niets aan af.',
      ],
    },
  ] as { title: string; body: (Rich | { letters: string[] })[] }[],
  issuer: `Garantiegever: ${nursery.name} · Esserbroekweg\u00a02, 6731\u00a0DB Otterlo · KvK\u00a0${nursery.kvk}`,
} as const;
