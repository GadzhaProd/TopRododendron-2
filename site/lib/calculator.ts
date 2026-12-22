// The arithmetic of the hedge calculator (components/home/Calculator.tsx), without React. It starts empty: a result
// exists only once the measures, the variety and the size are all chosen; until then `missing` names what is left.
// Norms: content/pages/home.ts; prices: content/varieties.ts.
import { norms } from '@/content/pages/home';
import { sizeSlots, substrate, varieties } from '@/content/varieties';

export type Mode = 'haag' | 'border';
export type Shape = 'rond' | 'recht';
export type Field = 'length' | 'diameter' | 'bedLength' | 'bedWidth';
export type Missing = Field | 'variety' | 'size';

export type Choice = {
  mode: Mode;
  shape: Shape;
  /** the measures as they stand in their fields; '' = not filled in */
  texts: Record<Field, string>;
  /** index in `varieties` and in `sizeSlots`; null = not chosen */
  variety: number | null;
  slot: number | null;
  withSubstrate: boolean;
};

export const emptyChoice: Choice = {
  mode: 'haag',
  shape: 'rond',
  texts: { length: '', diameter: '', bedLength: '', bedWidth: '' },
  variety: null,
  slot: null,
  withSubstrate: false,
};

const num = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 });
export const figure = (n: number) => num.format(n);

const { min, length: maxLength, bed: maxBed } = norms.limits;
export const MIN = min;
export const MAX: Record<Field, number> = { length: maxLength, diameter: maxBed, bedLength: maxBed, bedWidth: maxBed };

/** A typed measure: digits with one optional decimal (comma or point); a point before three digits is a thousands mark. */
function parse(text: string) {
  const m = /^\d+(?:[.,]\d*)?/.exec(text.replace(/\s/g, '').replace(/\.(?=\d{3}(?:\D|$))/g, ''));
  return m ? parseFloat(m[0].replace(',', '.')) : NaN;
}

/** The number the calculation uses: inside the limits, in half metres; null while nothing usable is filled in. */
export function measure(text: string, field: Field): number | null {
  const v = parse(text);
  if (!(v > 0)) return null;
  return Math.min(MAX[field], Math.max(MIN, Math.round(v * 2) / 2));
}

/** One metre more or less; from an empty field "more" starts at 1 m and "less" does nothing. */
export function stepped(text: string, field: Field, by: 1 | -1): string {
  const v = measure(text, field);
  if (v == null) return by > 0 ? figure(MIN) : '';
  return figure(Math.min(MAX[field], Math.max(MIN, v + by)));
}

/** The measures asked for in this mode, in the order of the form. */
export function fields({ mode, shape }: Pick<Choice, 'mode' | 'shape'>): Field[] {
  return mode === 'haag' ? ['length'] : shape === 'rond' ? ['diameter'] : ['bedLength', 'bedWidth'];
}

/** Metres of hedge, or square metres of bed; null while a measure is missing. */
export function extent(c: Pick<Choice, 'mode' | 'shape' | 'texts'>): number | null {
  const v = fields(c).map(f => measure(c.texts[f], f));
  if (v.includes(null)) return null;
  const [a, b] = v as number[];
  return c.mode === 'haag' ? a : c.shape === 'rond' ? (Math.PI * a ** 2) / 4 : a * b;
}

/** What is still to be chosen, in the order of the form. */
export function missing(c: Choice): Missing[] {
  const left: Missing[] = fields(c).filter(f => measure(c.texts[f], f) == null);
  if (c.variety == null) left.push('variety');
  if (c.slot == null) left.push('size');
  return left;
}

/** Another variety: the chosen size stays, unless the variety is not sold in it; then the size is open again. */
export function withVariety(c: Choice, variety: number): Choice {
  return { ...c, variety, slot: c.slot != null && varieties[variety].prices[c.slot] == null ? null : c.slot };
}

/** The result, or null while something is missing. */
export function plan(c: Choice) {
  const of = extent(c);
  if (of == null || c.variety == null || c.slot == null) return null;
  const variety = varieties[c.variety];
  const price = variety.prices[c.slot];
  if (price == null) return null;
  const density = (c.mode === 'border' ? norms.perSquareMetre : norms.perMetre)[c.slot];
  const plants = Math.ceil(of * density - 1e-9);
  const plantsSum = plants * price;
  const bags = c.withSubstrate ? plants : 0;
  const bagsSum = bags * substrate.price;
  return {
    variety,
    size: sizeSlots[c.slot],
    price,
    /** metres of hedge, or square metres of bed */
    extent: of,
    /** plants per metre or per square metre */
    density,
    /** the distance between the plants, to 5 cm */
    apart: Math.round(100 / (c.mode === 'border' ? Math.sqrt(density) : density) / 5) * 5,
    plants,
    plantsSum,
    bags,
    bagsSum,
    total: plantsSum + bagsSum,
  };
}
