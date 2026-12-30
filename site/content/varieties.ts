// The seven varieties: names, prices per size, facts and photos.
// Prices are provisional (docs/prijzen.md; owner 25 Nov: Rhododendronwal's selling prices as of 25 Nov) until the owner
// confirms them. One price per size, no "old" prices. Source: mockup tools/calc3.py (SOORTEN, BAG) and tools/soort.py (V).

export type SizeSlot = { id: string; min: number; max: number; label: string };

/** The five size classes of the shop, in cm. Larger sizes on request. */
export const sizeSlots: SizeSlot[] = [
  { id: '40-50', min: 40, max: 50, label: '40–50 cm' },
  { id: '50-60', min: 50, max: 60, label: '50–60 cm' },
  { id: '60-80', min: 60, max: 80, label: '60–80 cm' },
  { id: '80-100', min: 80, max: 100, label: '80–100 cm' },
  { id: '100-120', min: 100, max: 120, label: '100–120 cm' },
];

export type Position = 'zon' | 'half' | 'schaduw';

export const positionLabel: Record<Position, string> = {
  zon: 'Halfschaduw of zon',
  half: 'Halfschaduw',
  schaduw: 'Halfschaduw of schaduw',
};

export type Photo = { src: string; width: number; height: number; alt: string };

/** A whole truss of the variety, or a heap of the substrate, cut out of a photo (transparent WebP): it grows out of the corner
    of the card on its page (components/soort/InfoCard.tsx). `wide` is its place there from 861 px, in % of the card's width: how
    wide it is and how far it runs past the right edge. Its height is the same for all (InfoCard.module.css). */
export type Cutout = {
  src: string;
  width: number;
  height: number;
  wide: { width: number; right: number };
  /** below 861 px: how much of its height shows above the foot of the card (0.8 where not given) */
  seen?: number;
};

export type Variety = {
  slug: string;
  name: string;
  /** price per plant for each of the five size slots, in euros; null = not sold in that size */
  prices: [number | null, number | null, number | null, number | null, number | null];
  /** the variety's own size range in cm, as on the assortment cards ("50 tot 180 cm"); above 120 cm on request */
  range: { min: number; max: number };
  bloom: string;
  /** grown height and width in metres, Dutch decimal comma */
  height: string;
  width: string;
  position: Position;
  growth: string;
  /** hardy to minus this many °C (RHS rating, docs/winterhardheid.md) */
  hardy: number;
  about: string;
  /** the plant in one line for a search result: with the name and the price it stays under 155 characters */
  brief: string;
  /** the flower's own soft colour: the tile of a price takes it under the pointer on the catalogue (from 1100 px) */
  glow: string;
  /** object-position of the bush photo on a card */
  focus: string;
  photos: { flower: Photo; bush: Photo };
  cutout: Cutout;
  /** the card's own colour where `glow` is too pale to carry the flower (white petals) */
  ground?: string;
};

const SUN = '; verdraagt zon als de grond vochtig blijft.';

const photo = (slug: string, kind: 'flower' | 'bush', name: string, width: number, height: number): Photo => ({
  src: `/img/${slug}${kind === 'bush' ? '-2' : ''}-lg.webp`,
  width,
  height,
  alt: kind === 'bush' ? `${name}, bloeiende struik` : `${name}, bloem van dichtbij`,
});

const cutout = (slug: string, width: number, height: number, wide: Cutout['wide']): Cutout => ({
  src: `/img/${slug}-los.webp`,
  width,
  height,
  wide,
});

export const varieties: Variety[] = [
  {
    slug: 'nova-zembla',
    name: 'Nova Zembla',
    prices: [null, 19.5, 31.5, 55, 115],
    range: { min: 50, max: 180 },
    bloom: 'Mei–juni',
    height: '3',
    width: '2,5',
    position: 'zon',
    growth: 'Matig',
    hardy: 15,
    about:
      'Een van de bekendste rode rhododendrons: helderrode bloemtrossen boven donkergroen, groenblijvend blad. Als solitair, in een groep of als haag' +
      SUN,
    brief: 'helderrode bloemen boven donkergroen blad, bloei in mei–juni',
    glow: '#f2adb4',
    focus: '50% 70%',
    photos: {
      flower: photo('nova-zembla', 'flower', 'Nova Zembla', 1024, 1024),
      bush: photo('nova-zembla', 'bush', 'Nova Zembla', 896, 1200),
    },
    cutout: { ...cutout('nova-zembla', 1149, 1100, { width: 36.86, right: 4.86 }), seen: 0.82 },
  },
  {
    slug: 'catawbiense-grandiflorum',
    name: 'Catawbiense Grandiflorum',
    prices: [null, 19.5, 31.75, 49, 100],
    range: { min: 50, max: 225 },
    bloom: 'Mei–juni',
    height: '3',
    width: '3',
    position: 'zon',
    growth: 'Matig tot snel',
    hardy: 20,
    about:
      'Een van de grootste soorten die wij kweken, met lila-roze bloemtrossen en groenblijvend blad. Geschikt voor een hoge haag, een afscherming of een grote groep' +
      SUN,
    brief: 'lila-roze bloemen, bloei in mei–juni, tot 3 m hoog',
    glow: '#e1cff2',
    focus: '50% 50%',
    photos: {
      flower: photo('catawbiense-grandiflorum', 'flower', 'Catawbiense Grandiflorum', 1344, 1800),
      bush: photo('catawbiense-grandiflorum', 'bush', 'Catawbiense Grandiflorum', 1344, 1800),
    },
    cutout: cutout('catawbiense-grandiflorum', 1160, 1192, { width: 34, right: 4 }),
  },
  {
    slug: 'cunninghams-white',
    name: 'Cunningham’s White',
    prices: [null, 23.5, 38.5, 55, 157.5],
    range: { min: 50, max: 225 },
    bloom: 'April–mei',
    height: '2,5',
    width: '2,5',
    position: 'half',
    growth: 'Langzaam',
    hardy: 20,
    about:
      'De vroegste bloeier van ons assortiment: witte bloemen met een lichtroze tint. Een volle, compacte, groenblijvende struik; als solitair, in een groep of als haag.',
    brief: 'witte bloemen met een lichtroze tint, bloei in april–mei',
    glow: '#f8f3e8',
    focus: '50% 40%',
    photos: {
      flower: photo('cunninghams-white', 'flower', 'Cunningham’s White', 1344, 1800),
      bush: photo('cunninghams-white', 'bush', 'Cunningham’s White', 1344, 1800),
    },
    cutout: cutout('cunninghams-white', 1100, 952, { width: 38, right: 6.5 }),
    ground: '#efe6c4',
  },
  {
    slug: 'catawbiense-boursault',
    name: 'Catawbiense Boursault',
    prices: [19.5, 24.5, 29.5, 49, 135],
    range: { min: 40, max: 180 },
    bloom: 'Mei–juni',
    height: '2,5',
    width: '2,5',
    position: 'zon',
    growth: 'Matig',
    hardy: 15,
    about:
      'Paars-lavendelkleurige bloemtrossen op een compacte, goed vertakte, groenblijvende struik. Als solitair, in een groep of als haag' + SUN,
    brief: 'paars-lavendelkleurige bloemen, bloei in mei–juni',
    glow: '#dfb9df',
    focus: '50% 50%',
    photos: {
      flower: photo('catawbiense-boursault', 'flower', 'Catawbiense Boursault', 1344, 1800),
      bush: photo('catawbiense-boursault', 'bush', 'Catawbiense Boursault', 1344, 1800),
    },
    cutout: cutout('catawbiense-boursault', 1200, 984, { width: 39.5, right: 7 }),
  },
  {
    slug: 'roseum-elegans',
    name: 'Roseum Elegans',
    prices: [null, 29.5, 31.75, 49, 100],
    range: { min: 50, max: 225 },
    bloom: 'Mei–juni',
    height: '2,5',
    width: '2,5',
    position: 'zon',
    growth: 'Matig tot snel',
    hardy: 20,
    about:
      'Warmroze tot lavendelroze bloemtrossen op een brede, krachtige, groenblijvende struik. Als solitair of als haag in een ruimere tuin' + SUN,
    brief: 'warmroze tot lavendelroze bloemen, bloei in mei–juni',
    glow: '#efc1dc',
    focus: '50% 60%',
    photos: {
      flower: photo('roseum-elegans', 'flower', 'Roseum Elegans', 1024, 1024),
      bush: photo('roseum-elegans', 'bush', 'Roseum Elegans', 1024, 1024),
    },
    cutout: { ...cutout('roseum-elegans', 940, 1008, { width: 38, right: 5.5 }), seen: 0.72 },
  },
  {
    slug: 'ponticum',
    name: 'Ponticum',
    prices: [null, 23, 31.75, 49, 125],
    range: { min: 50, max: 120 },
    bloom: 'Mei–juni',
    height: '4',
    width: '4',
    position: 'schaduw',
    growth: 'Snel',
    hardy: 20,
    about: 'Violetpaarse bloemen op een snelgroeiende, groenblijvende struik. Geschikt voor een grote tuin of een hoge afscherming.',
    brief: 'violetpaarse bloemen, snelle groeier, tot 4 m hoog',
    glow: '#cec8ed',
    focus: '50% 50%',
    photos: {
      flower: photo('ponticum', 'flower', 'Ponticum', 1024, 1536),
      bush: photo('ponticum', 'bush', 'Ponticum', 1344, 1800),
    },
    cutout: cutout('ponticum', 1100, 1116, { width: 33, right: 3 }),
  },
  {
    slug: 'ponticum-roseum',
    name: 'Ponticum Roseum',
    prices: [17.5, 19.5, 31.75, 49, 125],
    range: { min: 40, max: 160 },
    bloom: 'Mei–juni',
    height: '4',
    width: '3,5',
    position: 'schaduw',
    growth: 'Snel',
    hardy: 20,
    about: 'Roze tot lichtpaarse bloemen op een snelgroeiende, groenblijvende struik. Geschikt voor een hoge haag of een afscherming.',
    brief: 'roze tot lichtpaarse bloemen, snelle groeier, tot 4 m hoog',
    glow: '#f8ccd6',
    focus: '50% 50%',
    photos: {
      flower: photo('ponticum-roseum', 'flower', 'Ponticum Roseum', 1344, 1800),
      bush: photo('ponticum-roseum', 'bush', 'Ponticum Roseum', 1344, 1800),
    },
    cutout: cutout('ponticum-roseum', 1074, 1215, { width: 33, right: 3 }),
  },
];

/** The small words of a variety card (homepage). */
export const cardCopy = {
  bloom: (months: string) => `Bloeit ${months.charAt(0).toLowerCase()}${months.slice(1)}`,
  from: 'vanaf',
  sizeNote: (size: string) => `voor ${size}, met kluit`,
} as const;

/** The facts of a variety in the price list: the grown height, and what the planting place is called. */
export const factCopy = {
  height: (metres: string) => `Tot ${metres}\u00a0m hoog`,
  position: 'Standplaats',
} as const;

/** When to plant, the owner's own words (faq of the old site, shortened). */
export const plantingTime = 'Het hele jaar, behalve bij vorst; het best maart–april of september–oktober';

export const varietyBySlug = (slug: string) => varieties.find(v => v.slug === slug);

/** The sizes a variety is sold in, with their price. */
export const sizesOf = (v: Variety) =>
  sizeSlots.flatMap((slot, i) => (v.prices[i] == null ? [] : [{ ...slot, price: v.prices[i] as number }]));

/** The lowest price of a variety, for "vanaf" on the cards. */
export const fromPrice = (v: Variety) => Math.min(...v.prices.filter((p): p is number => p != null));

/** The substrate, sold per bag of 40 L. Collected at the field only; it travels with plants when delivered. */
export const substrate = {
  slug: 'substraat',
  name: 'Tuinturf-substraat',
  bag: '40 L',
  bagLong: 'zak van 40 L',
  price: 16.5,
  /** the soft colour of its price tile under the pointer on the catalogue */
  glow: '#ece4cf',
  /** the same sand a tone deeper, the ground of the card on its page */
  ground: '#e4d6b9',
  photo: { src: '/img/tuinturf-sm.webp', width: 900, height: 900, alt: 'Tuinturf-substraat van dichtbij' },
  /** the heap of the photo above; its slope and foot go on a little below the photo's own edge, with pieces of the same heap */
  cutout: { src: '/img/tuinturf-los.webp', width: 1110, height: 756, wide: { width: 52.9, right: 1.6 }, seen: 0.737 },
} as const;
