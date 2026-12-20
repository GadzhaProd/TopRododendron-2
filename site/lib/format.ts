// Formatting in Dutch: euros, sizes, counts.

const eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });

/** "€ 19,50" with a no-break space between the sign and the amount, as in the mockup. */
export function euro(amount: number): string {
  return eur.format(amount).replace(/\s/, '\u00a0');
}

/** "60–80 cm" that never breaks inside: no-break spaces, word joiners round the dash. */
export function sizeText(label: string): string {
  return label.replace(/ /g, '\u00a0').replace(/–/g, '\u2060–\u2060');
}

/** Keeps a phone number, a postcode or "€ 75" on one line. */
export function nbsp(text: string): string {
  return text.replace(/ /g, '\u00a0');
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
