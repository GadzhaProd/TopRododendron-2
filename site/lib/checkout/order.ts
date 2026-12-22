// The order: its lines, the total and the snapshot the confirmation page shows (mockup: bestellen-a-js). Pure functions.

import { asksInvoiceAddress, type CheckoutForm, type PayMethod } from './form';

export type OrderLine = { qty: number; name: string; size: string; amount: number; bag?: true };

export type CartContents = {
  lines: { name: string; sizeLabel: string; qty: number; amount: number }[];
  bags: number;
  bagsAmount: number;
};

/** plants first, then the substrate as one line */
export function orderLines(cart: CartContents, bag: { name: string; size: string }): OrderLine[] {
  const lines: OrderLine[] = cart.lines.map(l => ({ qty: l.qty, name: l.name, size: l.sizeLabel, amount: l.amount }));
  if (cart.bags) lines.push({ qty: cart.bags, name: bag.name, size: bag.size, amount: cart.bagsAmount, bag: true });
  return lines;
}

/** the plants and substrate, the delivery costs (only when delivered) and the total, in cents so no rounding drifts */
export function totals(lines: OrderLine[], way: CheckoutForm['way'], deliveryPrice: number) {
  const goods = lines.reduce((n, l) => n + Math.round(l.amount * 100), 0);
  const delivery = way === 'bezorgen' ? Math.round(deliveryPrice * 100) : 0;
  return { goods: goods / 100, delivery: delivery / 100, total: (goods + delivery) / 100 };
}

/** The receipt above the phone's button: up to four lines in full; with more, the first three and one line for the rest. */
export function foldLines(lines: OrderLine[]) {
  if (lines.length <= 4) return { shown: lines, rest: null };
  const hidden = lines.slice(3);
  return {
    shown: lines.slice(0, 3),
    rest: {
      sorts: new Set(hidden.filter(l => !l.bag).map(l => l.name)).size,
      substrate: hidden.some(l => l.bag),
      amount: hidden.reduce((n, l) => n + Math.round(l.amount * 100), 0) / 100,
    },
  };
}

/** a sample number until a shop system gives its own */
export const orderNumber = (random: () => number = Math.random) => `TR-${10000 + Math.floor(random() * 90000)}`;

type Address = { street: string; city: string };
type Business = { company: string; kvk: string; btw: string; invoice: Address | null };
export const addressOf = (f: CheckoutForm, pre: '' | 'f-'): Address => ({
  street: [f[`${pre}straat`], f[`${pre}huisnr`], f[`${pre}toev`]].map(v => v.trim()).filter(Boolean).join(' '),
  city: [f[`${pre}postcode`], f[`${pre}plaats`]].map(v => v.trim()).filter(Boolean).join(' '),
});

export type Order = {
  nr: string;
  way: 'bezorgen' | 'afhalen';
  pay: PayMethod;
  day: string;
  name: string;
  email: string;
  note: string;
  lines: OrderLine[];
  plants: number;
  bags: number;
  goods: number;
  delivery: number;
  total: number;
  /** delivery only */
  to: Address | null;
  /** a business order: the company, its numbers and the invoice address (null = the delivery address) */
  business: Business | null;
};

/** the invoice of a business order, null for a private one */
export const businessOf = (f: CheckoutForm): Business | null =>
  f.zakelijk
    ? {
        company: f.bedrijf.trim(),
        kvk: f.kvk.trim(),
        btw: f.btw.trim().toUpperCase(),
        invoice: asksInvoiceAddress(f) ? addressOf(f, 'f-') : null,
      }
    : null;

export function buildOrder(f: CheckoutForm, lines: OrderLine[], deliveryPrice: number, nr: string): Order {
  const way = f.way === 'bezorgen' ? 'bezorgen' : 'afhalen';
  return {
    nr,
    way,
    pay: f.pay,
    day: f.day,
    name: f.naam.trim(),
    email: f.email.trim(),
    note: f.opmerking.trim(),
    lines,
    plants: lines.reduce((n, l) => n + (l.bag ? 0 : l.qty), 0),
    bags: lines.reduce((n, l) => n + (l.bag ? l.qty : 0), 0),
    ...totals(lines, way, deliveryPrice),
    to: way === 'bezorgen' ? addressOf(f, '') : null,
    business: businessOf(f),
  };
}

/** the snapshot kept for the tab, or null when there is none or it cannot be read. Everything the thank-you page shows
    is checked: a stale snapshot from an older version of the page, or one edited by hand, is refused, not half-shown */
const PAY: readonly PayMethod[] = ['ideal', 'transfer', 'onReceipt'];
const isText = (v: unknown): v is string => typeof v === 'string';
const isAmount = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const isCount = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0;
const isAddress = (v: unknown): v is Address => !!v && typeof v === 'object' && isText((v as Address).street) && isText((v as Address).city);
const isLine = (v: unknown): v is OrderLine => {
  if (!v || typeof v !== 'object') return false;
  const l = v as OrderLine;
  return isCount(l.qty) && l.qty > 0 && isText(l.name) && isText(l.size) && isAmount(l.amount) && (l.bag === undefined || l.bag === true);
};
const isBusiness = (v: unknown): v is Business => {
  if (!v || typeof v !== 'object') return false;
  const b = v as Business;
  return isText(b.company) && isText(b.kvk) && isText(b.btw) && (b.invoice === null || isAddress(b.invoice));
};

export function parseOrder(raw: string | null): Order | null {
  try {
    const o = JSON.parse(raw ?? 'null') as Partial<Order> | null;
    if (!o || typeof o !== 'object' || !isText(o.nr) || !Array.isArray(o.lines) || !o.lines.length || !o.lines.every(isLine)) return null;
    if (o.way !== 'bezorgen' && o.way !== 'afhalen') return null;
    if (!PAY.includes(o.pay as PayMethod)) return null;
    if (![o.email, o.name, o.note, o.day].every(isText)) return null;
    if (!isCount(o.plants) || !isCount(o.bags) || ![o.goods, o.delivery, o.total].every(isAmount)) return null;
    if (o.way === 'bezorgen' ? !isAddress(o.to) : o.to !== null) return null;
    if (o.business !== null && !isBusiness(o.business)) return null;
    return o as Order;
  } catch {
    return null;
  }
}
