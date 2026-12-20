// What the checkout keeps for this tab (mockup: "tb-bestel" and "tb-order" in sessionStorage): the form, so a reload
// keeps what was filled in, and the snapshot of the last order for the confirmation page.
import { useSyncExternalStore } from 'react';

export const FORM_KEY = 'tr-checkout-v1';
export const ORDER_KEY = 'tr-order-v1';

export function readTab(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeTab(key: string, value: string | null) {
  try {
    if (value === null) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, value);
  } catch {
    /* private mode: kept for this page only */
  }
}

const never = () => () => {};
/** false on the server and while hydrating: the tab's storage and the cart are only read after that */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false);
