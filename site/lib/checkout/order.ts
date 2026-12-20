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
const address = (f: CheckoutForm, pre: '' | 'f-'): Address => ({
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
  business: { company: string; kvk: string; btw: string; invoice: Address | null } | null;
};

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
    to: way === 'bezorgen' ? address(f, '') : null,
    business: f.zakelijk
      ? {
          company: f.bedrijf.trim(),
          kvk: f.kvk.trim(),
          btw: f.btw.trim().toUpperCase(),
          invoice: asksInvoiceAddress(f) ? address(f, 'f-') : null,
        }
      : null,
  };
}

/** the snapshot kept for the tab, or null when there is none or it cannot be read */
export function parseOrder(raw: string | null): Order | null {
  try {
    const o = JSON.parse(raw ?? 'null') as Partial<Order> | null;
    if (!o || typeof o.nr !== 'string' || !Array.isArray(o.lines) || !o.lines.length) return null;
    const numbers = [o.plants, o.bags, o.goods, o.delivery, o.total, ...o.lines.flatMap(l => [l.qty, l.amount])];
    if (numbers.some(n => typeof n !== 'number')) return null;
    const texts = [o.email, o.name, o.note, o.day, o.way, o.pay];
    if (texts.some(t => typeof t !== 'string') || (o.way === 'bezorgen' && !o.to)) return null;
    return o as Order;
  } catch {
    return null;
  }
}
