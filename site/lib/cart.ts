'use client';
// The cart: plants by variety and size, and bags of substrate. Kept in localStorage so it survives a reload and a new
// tab; read through useSyncExternalStore so the server render (empty cart) and the first client render agree.
// Names and prices are read from content/ at render time, so a price change in content/ reaches carts already filled.
// A line taken out with the bin leaves the cart (and the storage) at once, but keeps its place in memory for a moment, so
// the drawer can offer "Zet terug" there.

import { useSyncExternalStore } from 'react';
import { substrate, varieties, sizeSlots } from '@/content/varieties';

export type CartLine = { slug: string; sizeId: string; qty: number; /** taken out; "Zet terug" is still offered */ removed?: true };
export type CartState = { lines: CartLine[]; bags: number; /** bags taken out; "Zet terug" is still offered */ removedBags?: number };

/** a line of the cart: the variety and its size, or the bags of substrate */
export const BAGS = 'bags';
export const lineKey = (l: { slug: string; sizeId: string }) => `${l.slug}-${l.sizeId}`;

export const MAX_QTY = 999;
const KEY = 'tr-cart-v1';
const EMPTY: CartState = { lines: [], bags: 0 };

let state: CartState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function clamp(n: number) {
  return Math.max(1, Math.min(MAX_QTY, Math.round(n)));
}

function sanitize(raw: unknown): CartState {
  if (!raw || typeof raw !== 'object') return EMPTY;
  const r = raw as Partial<CartState>;
  const lines = Array.isArray(r.lines)
    ? r.lines.filter(
        (l): l is CartLine =>
          !!l && typeof l.slug === 'string' && typeof l.sizeId === 'string' && typeof l.qty === 'number' && l.qty > 0,
      )
    : [];
  return { lines: lines.map(l => ({ ...l, qty: clamp(l.qty) })), bags: typeof r.bags === 'number' && r.bags > 0 ? clamp(r.bags) : 0 };
}

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    state = sanitize(JSON.parse(window.localStorage.getItem(KEY) || 'null'));
  } catch {
    state = EMPTY;
  }
  window.addEventListener('storage', e => {
    if (e.key !== KEY) return;
    try {
      state = sanitize(JSON.parse(e.newValue || 'null'));
    } catch {
      state = EMPTY;
    }
    listeners.forEach(l => l());
  });
}

/** the cart without what was taken out */
const settled = (s: CartState): CartState => ({ lines: s.lines.filter(l => !l.removed), bags: s.bags });

function set(next: CartState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(settled(next)));
  } catch {
    /* private mode: the cart lives for this page only */
  }
  listeners.forEach(l => l());
}

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const getSnapshot = () => {
  load();
  return state;
};
const getServerSnapshot = () => EMPTY;
/** the cart as it is now, outside React (the tests) */
export const readCart = getSnapshot;

/** something was just taken out and can still be put back */
const undoable = (s: CartState) => !!s.removedBags || s.lines.some(l => l.removed);

export const cart = {
  /** add plants of one variety and size; the same variety and size adds up on one line */
  addPlants(slug: string, sizeId: string, qty: number) {
    if (qty <= 0) return;
    const now = settled(state);
    const same = now.lines.find(l => l.slug === slug && l.sizeId === sizeId);
    const lines = same
      ? now.lines.map(l => (l === same ? { ...l, qty: clamp(l.qty + qty) } : l))
      : [...now.lines, { slug, sizeId, qty: clamp(qty) }];
    set({ ...now, lines });
  },
  addBags(n: number) {
    if (n <= 0) return;
    const now = settled(state);
    set({ ...now, bags: clamp(now.bags + n) });
  },
  setQty(key: string, qty: number) {
    if (key === BAGS) set({ ...state, bags: clamp(qty) });
    else set({ ...state, lines: state.lines.map(l => (lineKey(l) === key ? { ...l, qty: clamp(qty) } : l)) });
  },
  /** out of the cart; it can be put back until it is forgotten */
  remove(key: string) {
    if (key === BAGS) set({ ...state, bags: 0, removedBags: state.bags });
    else set({ ...state, lines: state.lines.map(l => (lineKey(l) === key ? { ...l, removed: true } : l)) });
  },
  /** "Zet terug": the same quantity in the same place */
  restore(key: string) {
    if (key === BAGS) set({ lines: state.lines, bags: state.removedBags ?? state.bags });
    else set({ ...state, lines: state.lines.map(l => (lineKey(l) === key ? { slug: l.slug, sizeId: l.sizeId, qty: l.qty } : l)) });
  },
  /** the offer to put it back is over; without a key: all of them */
  forget(key?: string) {
    if (!undoable(state)) return;
    if (!key) set(settled(state));
    else if (key === BAGS) set({ lines: state.lines, bags: state.bags });
    else set({ ...state, lines: state.lines.filter(l => !(l.removed && lineKey(l) === key)) });
  },
  clear() {
    set(EMPTY);
  },
};

export type PricedLine = CartLine & { name: string; sizeLabel: string; price: number; amount: number };

/**
 * The cart with names, prices and totals from content/. Lines whose variety or size no longer exists are left out.
 * `rows` also holds the lines just taken out, in their places; nothing else counts them.
 */
export function priced(s: CartState) {
  const rows: PricedLine[] = [];
  for (const l of s.lines) {
    const v = varieties.find(x => x.slug === l.slug);
    const i = sizeSlots.findIndex(x => x.id === l.sizeId);
    const price = v && i >= 0 ? v.prices[i] : null;
    if (!v || price == null) continue;
    rows.push({ ...l, name: v.name, sizeLabel: sizeSlots[i].label, price, amount: price * l.qty });
  }
  const lines = rows.filter(l => !l.removed);
  const plants = lines.reduce((n, l) => n + l.qty, 0);
  const bagsAmount = s.bags * substrate.price;
  const total = lines.reduce((n, l) => n + l.amount, 0) + bagsAmount;
  return { rows, lines, bags: s.bags, bagPrice: substrate.price, bagsAmount, plants, count: plants + s.bags, total, onlySubstrate: !lines.length && s.bags > 0, empty: !lines.length && !s.bags, undoable: undoable(s) };
}

export function useCart() {
  const s = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { state: s, ...priced(s), ...cart };
}

/* ---- the drawer: open from anywhere (header, phone menu, "In winkelwagen" on a page) ---- */
let drawerOpen = false;
let opener: HTMLElement | null = null;
const drawerListeners = new Set<() => void>();
const subDrawer = (cb: () => void) => {
  drawerListeners.add(cb);
  return () => drawerListeners.delete(cb);
};
export const cartDrawer = {
  open(from?: HTMLElement | null) {
    opener = from ?? (document.activeElement as HTMLElement | null);
    drawerOpen = true;
    drawerListeners.forEach(l => l());
  },
  close() {
    drawerOpen = false;
    drawerListeners.forEach(l => l());
    const o = opener;
    opener = null;
    if (o && document.contains(o)) o.focus({ preventScroll: true });
  },
};
export function useCartDrawer() {
  return useSyncExternalStore(subDrawer, () => drawerOpen, () => false);
}
