// The checkout form: its values, which fields apply, and what is wrong with them (mockup: bestellen-a-js). Pure
// functions; the words of each error are in content/pages/bestellen.ts.

import { isOpenDay, isSaturday } from './dates';
import { formatPostcode, isIslandPostcode, isPostcode, splitHouseNumber, splitStreet } from './postcode';

export type Way = '' | 'bezorgen' | 'afhalen';
export type PayMethod = 'ideal' | 'transfer' | 'onReceipt';

/** the delivery address has no prefix, the invoice address "f-" */
export type Prefix = '' | 'f-';
export const ADDRESS_KEYS = ['postcode', 'huisnr', 'toev', 'straat', 'plaats'] as const;
export type AddressKey = `${Prefix}${(typeof ADDRESS_KEYS)[number]}`;
export type TextKey = 'naam' | 'email' | 'tel' | 'bedrijf' | 'kvk' | 'btw' | 'opmerking' | AddressKey;

export type CheckoutForm = Record<TextKey, string> & {
  /** nothing is chosen at first */
  way: Way;
  /** the preferred day "YYYY-MM-DD"; '' = as soon as possible */
  day: string;
  zakelijk: boolean;
  /** the invoice address differs from the delivery address */
  factuuradres: boolean;
  pay: PayMethod;
};

const TEXT_KEYS: TextKey[] = [
  'naam',
  'email',
  'tel',
  'bedrijf',
  'kvk',
  'btw',
  'opmerking',
  ...ADDRESS_KEYS,
  ...ADDRESS_KEYS.map(k => `f-${k}` as const),
];

export const EMPTY_FORM: CheckoutForm = {
  ...(Object.fromEntries(TEXT_KEYS.map(k => [k, ''])) as Record<TextKey, string>),
  way: '',
  day: '',
  zakelijk: false,
  factuuradres: false,
  pay: 'ideal',
};

/** what was kept for this tab; anything unexpected is dropped */
export function parseForm(raw: unknown): CheckoutForm {
  const form: CheckoutForm = { ...EMPTY_FORM };
  if (!raw || typeof raw !== 'object') return form;
  const r = raw as Record<string, unknown>;
  for (const k of TEXT_KEYS) if (typeof r[k] === 'string') form[k] = r[k];
  if (r.way === 'bezorgen' || r.way === 'afhalen') form.way = r.way;
  if (r.pay === 'ideal' || r.pay === 'transfer' || r.pay === 'onReceipt') form.pay = r.pay;
  if (typeof r.day === 'string') form.day = r.day;
  form.zakelijk = r.zakelijk === true;
  form.factuuradres = r.factuuradres === true;
  return form;
}

/**
 * Keeps the preferred day possible: a day that has passed (or closed since) is dropped; a Saturday stands for pick-up
 * only, and `saturdayDropped` says that one was taken away (the line under the calendar).
 */
export function fitDay(form: CheckoutForm, today: Date): { form: CheckoutForm; saturdayDropped: boolean } {
  if (!form.day) return { form, saturdayDropped: false };
  if (!isOpenDay(form.day, today)) return { form: { ...form, day: '' }, saturdayDropped: false };
  if (isSaturday(form.day) && form.way !== 'afhalen') return { form: { ...form, day: '' }, saturdayDropped: true };
  return { form, saturdayDropped: false };
}

export type FieldKey = Exclude<TextKey, 'opmerking' | 'toev' | 'f-toev'>;
export type ProblemCode = 'empty' | 'invalid' | 'island';

const required = (v: string) => (v ? null : 'empty');
const optional = (v: string, ok: boolean) => (!v || ok ? null : 'invalid');
const shaped = (v: string, ok: boolean) => (!v ? 'empty' : ok ? null : 'invalid');

/**
 * A telephone number as people write it: spaces, dashes, dots and brackets are ignored. A Dutch number (one 0 in front)
 * has exactly 10 digits, so a missing one is noticed; any other (+31, 0031, abroad) has 9 to 15.
 */
function isPhone(v: string): boolean {
  if (!/^\(?\+?[\d\s().-]+$/.test(v)) return false;
  const digits = v.replace(/\D/g, '');
  if (!v.includes('+') && /^0(?!0)/.test(digits)) return digits.length === 10;
  return digits.length >= 9 && digits.length <= 15;
}

/** company numbers are copied with their spaces, dots and dashes ("82 48 02 73", "NL0012.34.567.B01") */
const compact = (v: string) => v.replace(/[\s.-]/g, '').toUpperCase();
const KVK = /^\d{8}$/;
const BTW = /^NL\d{9}B\d{2}$/;
/** the number as it is registered; anything that is not one is left as typed */
export const formatKvk = (v: string) => (KVK.test(compact(v)) ? compact(v) : v);
export const formatBtw = (v: string) => (BTW.test(compact(v)) ? compact(v) : v);

const ADDRESS_RULES = {
  postcode: (v: string) => shaped(v, isPostcode(v)),
  huisnr: (v: string) => shaped(v, /^\d+$/.test(v)),
  straat: required,
  plaats: required,
};

const RULES: Record<FieldKey, (v: string) => ProblemCode | null> = {
  naam: required,
  email: v => shaped(v, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)),
  tel: v => shaped(v, isPhone(v)),
  bedrijf: required,
  kvk: v => optional(v, KVK.test(compact(v))),
  btw: v => optional(v, BTW.test(compact(v))),
  ...ADDRESS_RULES,
  'f-postcode': ADDRESS_RULES.postcode,
  'f-huisnr': ADDRESS_RULES.huisnr,
  'f-straat': required,
  'f-plaats': required,
};

export const isFieldKey = (k: string): k is FieldKey => k in RULES;
export const checkField = (key: FieldKey, value: string): ProblemCode | null => RULES[key](value.trim());

/** the invoice address is asked for: a business order that is picked up, or with its own invoice address */
export const asksInvoiceAddress = (f: CheckoutForm) => f.zakelijk && ((f.way === 'bezorgen' && f.factuuradres) || f.way === 'afhalen');

/** is the field on the screen for these answers? A hidden field is never wrong. */
export function applies(key: FieldKey, f: CheckoutForm): boolean {
  if (key.startsWith('f-')) return asksInvoiceAddress(f);
  if (key === 'bedrijf' || key === 'kvk' || key === 'btw') return f.zakelijk;
  if (key === 'postcode' || key === 'huisnr' || key === 'straat' || key === 'plaats') return f.way === 'bezorgen';
  return true;
}

/** the steps below 1024 px: 1 delivery or pick-up, 2 the day, 3 the details, 4 payment, 5 the overview */
export const STEPS = 5;
const STEP_FIELDS: Record<number, FieldKey[]> = {
  1: ['postcode', 'huisnr', 'straat', 'plaats'],
  3: ['naam', 'email', 'tel', 'bedrijf', 'kvk', 'btw', 'f-postcode', 'f-huisnr', 'f-straat', 'f-plaats'],
};
export const stepOfKey = (key: FieldKey | 'way') => (key === 'way' || STEP_FIELDS[1].includes(key) ? 1 : 3);

export type Problem = { key: FieldKey | 'way'; code: ProblemCode };

/** what is wrong in a step, in the order of the form */
export function stepProblems(f: CheckoutForm, step: number): Problem[] {
  const out: Problem[] = [];
  if (step === 1 && !f.way) out.push({ key: 'way', code: 'empty' });
  for (const key of STEP_FIELDS[step] ?? []) {
    if (!applies(key, f)) continue;
    const code = checkField(key, f[key]);
    if (code) out.push({ key, code });
  }
  // an island is only agreed by phone; said once the address itself is complete (pick-up stays possible)
  if (step === 1 && !out.length && f.way === 'bezorgen' && isIslandPostcode(f.postcode)) out.push({ key: 'postcode', code: 'island' });
  return out;
}

export const orderProblems = (f: CheckoutForm) => [...stepProblems(f, 1), ...stepProblems(f, 3)];

/** the step a visitor may stand on: never past a step that is not right yet */
export function reachableStep(wanted: number, f: CheckoutForm): number {
  const n = Math.max(1, Math.min(STEPS, Math.floor(wanted) || 1));
  for (let k = 1; k < n; k++) if (stepProblems(f, k).length) return k;
  return n;
}

/** postcodes and company numbers written the Dutch way, a letter moved out of the house number, a house number out of the street */
export function tidyForm(f: CheckoutForm): CheckoutForm {
  const out = { ...f, kvk: formatKvk(f.kvk), btw: formatBtw(f.btw) };
  for (const pre of ['', 'f-'] as const) {
    out[`${pre}postcode`] = formatPostcode(out[`${pre}postcode`]);
    const split = splitHouseNumber(out[`${pre}huisnr`], out[`${pre}toev`]);
    out[`${pre}huisnr`] = split.huisnr;
    out[`${pre}toev`] = split.toev;
    const street = splitStreet(out[`${pre}straat`], split.huisnr, split.toev);
    if (street) {
      out[`${pre}straat`] = street.straat;
      out[`${pre}huisnr`] = street.huisnr;
      out[`${pre}toev`] = street.toev;
    }
  }
  return out;
}
