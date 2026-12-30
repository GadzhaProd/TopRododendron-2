// The Plantgids (/plantgids), the page behind "Advies". Source: the approved mockup, plantgids.html
// (tools/plantgids_texts.py, tools/build_plantgids.py), taken word for word; the facts are checked in
// docs/plantgids-bronnen.md. Draft copy, the owner confirms. The table of the seven varieties is built from
// content/varieties.ts; phone, WhatsApp and routes: content/site.ts. The ids are linked to from other pages.

import type { Rich } from '@/components/doc/RichText';
import { nbsp, sizeText } from '@/lib/format';
import { phone, routes } from '../site';
import { positionLabel, varieties } from '../varieties';

export const meta = {
  /** the root layout adds "| Top Rhododendrons" */
  title: 'Plantgids: rhododendrons planten en verzorgen',
  description:
    'Zo plant en verzorgt u een rhododendron: de plek, het plantgat, water, bemesten, uitgebloeide bloemen weghalen, snoeien, een haag en de winter.',
} as const;

export const head = {
  crumb: 'Plantgids',
  title: 'Plantgids.',
  lead: 'Zo plant u een rhododendron, en zo blijft hij gezond: de plek, het planten, water, voeding, snoeien en de winter.',
} as const;

export const bodyLabel = 'Tekst';
export const contentsTitle = 'Inhoud';
/** the link back at the end of a chapter; not the words of the skip link ("Naar de inhoud") */
export const contentsBack = 'Terug naar Inhoud';

/* ---------- "Het jaar rond" ---------- */

export const calendar = {
  label: 'Het jaar rond',
  months: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
  /** a job; its bars from month to month (both included), strong = the best time, else possible; the same in words */
  rows: [
    {
      label: 'Planten',
      bars: [
        { from: 1, to: 12, best: false },
        { from: 3, to: 4, best: true },
        { from: 9, to: 10, best: true },
      ],
      words: 'het hele jaar als de grond niet bevroren of doorweekt is; het best maart–april en september–oktober',
    },
    {
      label: 'Bloei',
      bars: [
        { from: 4, to: 4, best: false },
        { from: 5, to: 6, best: true },
      ],
      words: 'mei–juni; Cunningham’s White al in april',
    },
    {
      label: 'Uitgebloeide trossen weg',
      bars: [
        { from: 5, to: 6, best: true },
        { from: 7, to: 7, best: false },
      ],
      words: 'direct na de bloei, mei–juni, soms nog in juli',
    },
    {
      label: 'Snoeien',
      bars: [
        { from: 5, to: 5, best: false },
        { from: 6, to: 6, best: true },
        { from: 7, to: 7, best: false },
      ],
      words: 'direct na de bloei, van eind mei tot begin juli',
    },
    {
      label: 'Bemesten, als het nodig is',
      bars: [
        { from: 3, to: 5, best: true },
        { from: 6, to: 6, best: false },
      ],
      words: 'maart–mei, uiterlijk begin juli',
    },
    {
      label: 'Water bij droogte',
      bars: [
        { from: 4, to: 10, best: false },
        { from: 7, to: 9, best: true },
      ],
      words: 'april–oktober; in juli–september ook voor de knoppen van volgend jaar',
    },
    {
      label: 'Aaltjes tegen taxuskever',
      bars: [
        { from: 4, to: 5, best: false },
        { from: 8, to: 9, best: true },
      ],
      words: 'het best eind augustus – begin september, anders april–mei',
    },
  ],
  keyBest: 'Het beste moment',
  keyAlso: 'Kan ook',
} as const;

/* ---------- the tables and the photo ---------- */

export type Table = {
  head: string[];
  rows: Rich[][];
  /** on the phone every row becomes a small list, each value under its column's name */
  stacked?: boolean;
  /** the widths of the columns, where the words alone do not divide the table well */
  columns?: string[];
};

const hedge: Table = {
  head: ['Hoogte bij levering', 'Planten per meter', 'Afstand'],
  rows: [
    [nbsp('40–60 cm'), '2', nbsp('50 cm')],
    [nbsp('60–80 cm'), '1,5', `ongeveer ${nbsp('65 cm')}`],
    [nbsp('80–120 cm'), '1', nbsp('1 meter')],
  ],
};

const problems: Table = {
  stacked: true,
  columns: ['23%', '34%', '43%'],
  head: ['Wat ziet u', 'Waardoor', 'Wat doet u'],
  rows: [
    [
      'Halfronde happen uit de bladranden',
      'Taxuskever: de kevers eten ’s nachts aan het blad. Erger zijn de witte larven in de grond, die aan de wortels eten.',
      'Aaltjes (nematoden) in de vochtige grond: het best eind augustus – begin september, of in april–mei als de grond warmer is dan 10–12\u00a0°C. Volg de verpakking. ’s Avonds kevers rapen met een zaklamp.',
    ],
    [
      'Bloemknoppen worden bruin en droog en blijven zitten',
      'Knopsterfte, een schimmel. Mogelijk speelt de rhododendroncicade een rol: groen met oranje strepen, in de nazomer op de plant.',
      'Breek de bruine knoppen eruit en gooi ze bij het restafval.',
    ],
    [
      'Jonge bladeren geel, de nerven groen',
      'Meestal grond die te kalkrijk is (pH te hoog), soms te nat of te diep geplant.',
      'IJzerchelaat helpt snel, maar tijdelijk; zure mulch en zwavel helpen op den duur. Kijk ook naar de plantdiepte en de afwatering.',
    ],
    [
      'De plant verwelkt en takken sterven af, terwijl de grond nat is',
      'Wortelrot (Phytophthora) in natte, zware grond.',
      'Genezen kan niet. Voorkomen wel: hoog planten, op klei een verhoogd bed, niet te veel water. Zet op die plek geen nieuwe rhododendron.',
    ],
    [
      'Bruine randen en vlekken op het blad',
      'In de zomer droogte met zon; na de winter uitdroging door vorst, zon en wind.',
      'Water geven, mulch, een beschutte plek; in de winter een windscherm voor jonge planten.',
    ],
    ['Opgerolde, slappe bladeren bij vorst', 'Normaal: zo beschermt de plant zich tegen uitdroging.', 'Niets. Bij zachter weer gaan ze weer open.'],
  ],
};

/** The seven varieties side by side, each name to its page. */
const sevenVarieties: Table = {
  stacked: true,
  head: ['Soort', 'Bloei', 'Hoogte, volgroeid', 'Standplaats', 'Winterhard'],
  rows: varieties.map(v => [
    [{ text: v.name, href: routes.variety(v.slug) }],
    sizeText(v.bloom),
    nbsp(`tot ${v.height} m`),
    positionLabel[v.position],
    nbsp(`tot −${v.hardy} °C`),
  ]),
};

export type Figure = {
  photo: { src: string; width: number; height: number; alt: string };
  title: string;
  place: string;
};

/** The owner's own photo (11 Dec): a nest in one of the nursery's rhododendrons. */
const nest: Figure = {
  photo: {
    src: '/img/nest-wekerom-lg.webp',
    width: 864,
    height: 1152,
    alt: 'Nest met jonge vogels tussen de bladeren van een rhododendron',
  },
  title: 'Een nest in een van onze rhododendrons.',
  place: 'Wekerom, mei.',
};

/* ---------- the articles ---------- */

export type Block =
  | { kind: 'p'; text: Rich }
  | { kind: 'sub'; text: string }
  | { kind: 'list'; items: Rich[] }
  | { kind: 'steps'; items: Rich[] }
  | { kind: 'note'; text: Rich }
  | { kind: 'calendar' }
  | { kind: 'table'; table: Table }
  | { kind: 'figure'; figure: Figure };

/** An article: its id, its title, in the margin when it is due, the blocks. */
export type Article = { id: string; title: string; when: string; blocks: Block[] };

const p = (text: Rich): Block => ({ kind: 'p', text });
const sub = (text: string): Block => ({ kind: 'sub', text });
const note = (text: Rich): Block => ({ kind: 'note', text });

export const articles: Article[] = [
  {
    id: 'jaar',
    title: 'Het jaar rond',
    when: 'Overzicht',
    blocks: [p('Wat u in welke maand doet. De maand waarin we nu zijn, is gemarkeerd.'), { kind: 'calendar' }],
  },
  {
    id: 'plek',
    title: 'De plek',
    when: 'Voor het planten',
    blocks: [
      p('Een rhododendron staat het liefst in lichte halfschaduw, uit de wind. In diepe schaduw bloeit hij weinig en groeit hij ijl.'),
      p(
        'Nova Zembla, Catawbiense Grandiflorum, Catawbiense Boursault en Roseum Elegans verdragen ook volle zon, als de grond niet uitdroogt. Ponticum en Ponticum Roseum staan ook goed in de schaduw.',
      ),
      p(
        'Ochtendzon en middagschaduw is een goede plek. Vermijd een hete muur op het zuiden of het westen, en een lage, open plek waar het vaak vriest: daar kan de vroege zon na een nachtvorst de jonge scheuten beschadigen.',
      ),
      p('Plant niet direct tegen beton of een fundering: de kalk daaruit maakt de grond minder zuur.'),
    ],
  },
  {
    id: 'planten',
    title: 'Planten',
    when: 'Maart–april, september–oktober',
    blocks: [
      sub('Wanneer'),
      p(
        'Een rhododendron met kluit kunt u het hele jaar planten, behalve als de grond bevroren of doorweekt is. Het best is maart–april of september–oktober: de grond is dan vochtig en de wortels groeien in voordat het warm wordt. Plant u in de zomer, kijk dan de eerste weken om de paar dagen of de kluit zelf vochtig blijft.',
      ),
      sub('Zo plant u'),
      {
        kind: 'steps',
        items: [
          'Zet de kluit een half uur in een kuip water, of geef hem ruim water tot hij helemaal nat is.',
          'Graaf een plantgat dat minstens twee keer zo breed is als de kluit, en niet dieper dan de kluit hoog is. Maak de bodem en de wanden los.',
          [
            'Meng de grond uit het gat met zuur substraat, zoals ons ',
            { text: 'tuinturf-substraat', href: routes.substraat },
            '. Wij rekenen 1\u00a0zak van 40\u00a0liter per plant; een grote plant met een brede kluit heeft meer nodig. Is uw grond al zuur en humusrijk, dan is het niet nodig; anders is het een voorwaarde voor de ',
            { text: 'aangroeigarantie', href: routes.garantie },
            '.',
          ],
          'Zet de plant in het gat, met de bovenkant van de kluit 2–3\u00a0cm boven de grond eromheen, nooit dieper. Draag de plant aan de kluit, niet aan de stam.',
          'Haal touw, draad en kunststof gaas altijd weg. Jute mag onderin blijven, maar sla het bovenop en aan de zijkanten open en knip het weg: jute dat boven de grond uitsteekt, trekt de kluit droog.',
          'Vul het gat met het mengsel, druk het aan met uw handen, niet met uw voeten, en geef ruim water.',
          'Leg 5–7\u00a0cm mulch van schors, naalden of bladcompost op de grond, tot zo ver als de takken reiken. Houd 5–10\u00a0cm rond de stam vrij.',
        ],
      },
      sub('Op klei'),
      p(
        'In zware klei blijft water in het plantgat staan, als in een emmer, en dan rotten de wortels. Plant daar hoger: op een heuvel of een verhoogd bed van ongeveer 30\u00a0cm, van de eigen grond gemengd met substraat en fijne schors. Zo loopt overtollig water weg.',
      ),
      note(
        'Te diep planten is de meest gemaakte fout: de plant groeit dan nauwelijks en kan op den duur doodgaan. Twijfelt u, plant dan liever iets te hoog dan te laag.',
      ),
    ],
  },
  {
    id: 'grond',
    title: 'Grond',
    when: 'pH 4,5–6',
    blocks: [
      p(
        'Rhododendrons willen zure, losse grond met veel humus: een pH tussen 4,5 en 6. Zandgrond en veengrond zijn goed; substraat in het plantgat en mulch erop houden de grond zuur.',
      ),
      p(
        'Op kalkrijke grond, met een pH rond 7, lukt het pas goed in een verhoogd bed van minstens 30\u00a0cm zure grond of substraat. De pH van een hele tuin blijvend verlagen is moeilijk.',
      ),
      p(
        'Worden de jonge bladeren geel terwijl de nerven groen blijven, dan is de grond meestal te kalkrijk: de plant kan het ijzer dan niet opnemen. IJzerchelaat helpt snel, maar tijdelijk; zure mulch en zwavel helpen op den duur. Gebruik geen kalk en geen houtas.',
      ),
      p('Een paar oude, gele bladeren binnen in de struik die afvallen, zijn normaal.'),
    ],
  },
  {
    id: 'water',
    title: 'Water geven',
    when: 'Vooral het eerste jaar',
    blocks: [
      p(
        'Rhododendrons hebben ondiepe wortels. Het eerste en het tweede jaar leven ze vooral van het water in hun kluit: geef dan bij droog weer elke week ongeveer 25\u00a0liter per m², op de kluit.',
      ),
      p(
        'Hangen de bladeren ’s ochtends al slap, of rollen ze in de zomer licht op, dan is het tijd om water te geven. Een uitgedroogde kluit neemt slecht water op: laat dan een tuinslang een paar uur zacht bij de stam lopen.',
      ),
      p(
        'Droogte in de nazomer kost bloemknoppen voor volgend jaar: geef ook in juli–september water als het droog is. Te veel water is ook schadelijk: de grond moet vochtig zijn, niet nat.',
      ),
      p('Regenwater is het beste. Kraanwater kan in droge periodes ook; in sommige regio’s is het harder, dat ziet u bij uw waterbedrijf.'),
      p('Hark of schoffel niet onder de struik: dat beschadigt de ondiepe wortels. Mulch houdt het onkruid weg en de grond vochtig.'),
    ],
  },
  {
    id: 'bemesten',
    title: 'Bemesten',
    when: 'Voorjaar, tot begin juli',
    blocks: [
      p('Op goede, zure grond heeft een rhododendron meestal geen mest nodig. Op schrale zandgrond, na flink snoeien of als de groei achterblijft, kan wat voeding helpen.'),
      p(
        'Geef dan in het voorjaar, maart–mei, mest voor zuurminnende planten (rhododendronmest), volgens de verpakking, rond de kluit en niet erop. Niet meer na begin juli: late scheuten worden niet op tijd hard voor de winter.',
      ),
      p('Te veel mest is schadelijker dan te weinig: de wortels en de bladeren verbranden. Geef nooit kalk.'),
    ],
  },
  {
    id: 'uitbloeien',
    title: 'Uitgebloeide bloemen weghalen',
    when: 'Direct na de bloei',
    blocks: [
      p(
        'Na de bloei groeien op de uitgebloeide bloemtrossen zaaddozen. Die kosten de plant kracht. Breek ze daarom direct na de bloei af: dan gaat die kracht naar de nieuwe scheuten en naar de bloemknoppen voor volgend jaar.',
      ),
      p(
        'Pak de uitgebloeide tros onderaan en breek hem af met een lichte draai, of duw hem met uw duim opzij. Dat gaat meestal makkelijk; met een snoeischaar kan het ook. Spaar de jonge scheuten en knoppen direct onder de tros.',
      ),
      p('Hoe eerder, hoe makkelijker: zodra de nieuwe scheuten groeien, zitten ze in de weg. Het hoeft niet, maar de plant blijft netter en bloeit het jaar erna vaak voller.'),
      note([
        'Haal alleen de uitgebloeide trossen weg, geen gezonde knoppen: de dikke, ronde knoppen aan de toppen zijn de bloemen van volgend jaar. Bruine, droge knoppen die niet opengaan, mogen wel weg (zie ',
        { text: 'Problemen herkennen', href: '#problemen' },
        ').',
      ]),
    ],
  },
  {
    id: 'snoeien',
    title: 'Snoeien',
    when: 'Eind mei – begin juli',
    blocks: [
      p('Een rhododendron hoeft niet gesnoeid te worden. Dode, zieke of hinderlijke takken mag u altijd weghalen.'),
      p(
        'Wilt u hem in vorm houden, snoei dan direct na de bloei, van eind mei tot begin juli. Daarna maakt de plant de bloemknoppen voor volgend jaar; wie later snoeit, knipt die weg. Snoei niet in de nazomer of de herfst: nieuwe scheuten worden dan niet op tijd hard voor de winter.',
      ),
      { kind: 'figure', figure: nest },
      p(
        'Kijk voor u snoeit eerst rustig tussen de takken. Een rhododendron is dicht en altijd groen; vogels bouwen er hun nest in, ook bij ons op het veld. Een nest dat in gebruik is, mag u niet verstoren: wacht dan met snoeien tot de jongen zijn uitgevlogen.',
      ),
      sub('Een oude, kale struik verjongen'),
      p(
        'Een rhododendron die onderin kaal is geworden, kunt u flink terugsnoeien. Het veiligst gaat dat in drie jaar: zaag elk jaar ongeveer een derde van de oudste takken laag af. Alles in één keer kan ook, vroeg in het voorjaar (half maart – begin april), tot 20–25\u00a0cm boven de grond; op heel oude takken lopen niet altijd nieuwe scheuten uit.',
      ),
      p('Na flink snoeien bloeit de plant meestal een jaar niet, soms een tot twee jaar minder. Geef daarna water, mulch en op schrale grond wat voeding.'),
    ],
  },
  {
    id: 'haag',
    title: 'Een haag',
    when: 'Planten per meter',
    blocks: [
      p('Voor een haag plant u dichter dan voor een losse struik. Onze richtlijn voor één rij:'),
      { kind: 'table', table: hedge },
      p([
        'Dichter geplant groeit de haag sneller dicht. Een losse struik krijgt meer ruimte: 1,5 tot 2,5\u00a0meter, naar de breedte die hij volgroeid heeft. Hoeveel planten en zakken substraat u nodig heeft, rekent u uit met de ',
        { text: 'calculator op de homepage', href: routes.calculator },
        '.',
      ]),
      p([
        'Een haag knipt u na de bloei, het liefst met een snoeischaar per tak: een heggenschaar knipt door de grote bladeren, en die worden bruin aan de randen. Kijk ook hier eerst of er vogels broeden (zie ',
        { text: 'Snoeien', href: '#snoeien' },
        ').',
      ]),
    ],
  },
  {
    id: 'winter',
    title: 'De winter',
    when: 'December–februari',
    blocks: [
      p([
        'Onze rhododendrons zijn winterhard (zie ',
        { text: 'de zeven soorten', href: '#soorten' },
        '). Bij strenge vorst rollen de bladeren op en hangen ze slap: dat is normaal, zo beschermt de plant zich. Bij zachter weer gaan ze weer open.',
      ]),
      p('Bruine randen en vlekken na de winter komen meestal door uitdroging: de grond is bevroren, terwijl zon en wind water uit de bladeren trekken. Daarom:'),
      {
        kind: 'list',
        items: [
          'Geef in de herfst bij droog weer water, vooral voor de eerste strenge vorst.',
          'Leg in de late herfst een laag mulch over de wortels.',
          'Zet bij een jonge of net geplante struik op een open plek een scherm van jute of windgaas aan de zuidwest- en westkant, de kant van de wind, bovenaan open.',
          'Vliesdoek kan bij strenge vorst; haal het weg als het weer zachter wordt. Stapel geen bladeren dicht om een kleine plant: er moet lucht bij kunnen.',
        ],
      },
    ],
  },
  {
    id: 'problemen',
    title: 'Problemen herkennen',
    when: 'Wat ziet u?',
    blocks: [{ kind: 'table', table: problems }],
  },
  {
    id: 'soorten',
    title: 'De zeven soorten',
    when: 'Naast elkaar',
    blocks: [p('Zo verschillen onze soorten. Op elke soortpagina vindt u de maten en de prijzen.'), { kind: 'table', table: sevenVarieties }],
  },
];

/** The line under the articles: a question left. */
export const end: Rich = [
  'Staat uw vraag er niet bij? Stuur een ',
  { text: phone.whatsapp.label, href: phone.whatsapp.href, external: true },
  ' of bel ',
  { text: nbsp(phone.call.display), href: phone.call.href },
  '. Op onze planten zit 3\u00a0maanden ',
  { text: 'aangroeigarantie', href: routes.garantie },
  ', en ',
  { text: 'tuinturf-substraat', href: routes.substraat },
  ' voor het plantgat is ook los te koop.',
];
