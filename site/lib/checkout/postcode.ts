// Dutch postcodes and house numbers (mockup: bestellen-a-js). Pure functions.

const PC = /^[1-9][0-9]{3}[A-Za-z]{2}$/;

/** spaces ignored: "6731  DB" with two spaces is right */
export const compactPostcode = (v: string) => v.replace(/\s/g, '');

export const isPostcode = (v: string) => PC.test(compactPostcode(v));

/** "6731db" → "6731 DB"; anything that is not a postcode is left as typed */
export function formatPostcode(v: string): string {
  const c = compactPostcode(v).toUpperCase();
  return PC.test(c) ? `${c.slice(0, 4)} ${c.slice(4)}` : v;
}

/**
 * The Wadden islands, by postcode (checked per postcode area on allecijfers.nl, 3 Dec; the official table at launch):
 * Texel 1791–1797, Terschelling 8881–8897, Vlieland 8899, Ameland 9161–9164, Schiermonnikoog 9166. Delivery there is
 * agreed by phone.
 */
export function isIslandPostcode(v: string): boolean {
  if (!isPostcode(v)) return false;
  const n = Number(compactPostcode(v).slice(0, 4));
  return (n >= 1791 && n <= 1797) || (n >= 8881 && n <= 8897) || n === 8899 || (n >= 9161 && n <= 9164) || n === 9166;
}

/**
 * A house number typed with its letter or addition ("12a", "12-b", "12 2"): that part moves to "Toevoeging" when the
 * field is empty. Digits alone stay the number.
 */
export function splitHouseNumber(huisnr: string, toev: string): { huisnr: string; toev: string } {
  const x = /^(\d+)\s*(?:[-\s]\s*([A-Za-z0-9]{1,4})|([A-Za-z][A-Za-z0-9]{0,3}))$/.exec(huisnr.trim());
  return x && !toev.trim() ? { huisnr: x[1], toev: (x[2] || x[3]).toUpperCase() } : { huisnr, toev };
}
