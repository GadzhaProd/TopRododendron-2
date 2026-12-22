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

/** a four-digit number that can be a year, as in the street names "Plein 1944" and "Laan 1813" */
const isYear = (n: string) => n.length === 4 && n >= '1500' && n <= '2099';

/**
 * A street written with its house number ("Esserbroekweg 12a"), as a browser fills in a whole address line: the number
 * and its addition go to their own fields, when those are empty or already hold the same. null = nothing to move.
 * Only a separate number at the end counts ("Laan 1940-1945 12" gives 12), and one that can be a year stays in the name
 * ("Plein 1944"). A real house number from 1500 to 2099 therefore stays too; its own field then asks for it.
 */
export function splitStreet(straat: string, huisnr: string, toev: string): { straat: string; huisnr: string; toev: string } | null {
  const value = straat.trim();
  const number = huisnr.trim();
  const addition = toev.trim().toUpperCase();
  for (const m of value.matchAll(/[\s,]+([1-9]\d{0,4})(?!\d)/g)) {
    const street = value.slice(0, m.index);
    const found = splitHouseNumber(m[1] + value.slice(m.index + m[0].length), '');
    if (!/\p{L}/u.test(street) || found.huisnr !== m[1]) continue;
    if (number ? number !== found.huisnr : isYear(found.huisnr)) continue;
    if (found.toev && addition && found.toev !== addition) return null;
    return { straat: street, huisnr: found.huisnr, toev: found.toev || toev };
  }
  return null;
}
