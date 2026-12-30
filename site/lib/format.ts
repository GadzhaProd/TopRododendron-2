// Formatting in Dutch: euros, sizes, counts.

const eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });

/** "€ 19,50" with a no-break space between the sign and the amount, as in the mockup. */
export function euro(amount: number): string {
  return eur.format(amount).replace(/\s/, '\u00a0');
}

/** "60–80 cm" or "mei–juni" that never breaks inside: no-break spaces, word joiners round the dash. */
export function sizeText(label: string): string {
  return label.replace(/ /g, '\u00a0').replace(/–/g, '\u2060–\u2060');
}

/** Keeps a phone number, a postcode or "€ 75" on one line. */
export function nbsp(text: string): string {
  return text.replace(/ /g, '\u00a0');
}

/** "6731 DB Otterlo": the postcode stays on one line. */
export function cityText(city: string): string {
  return city.replace(/^(\d{4}) (?=[A-Za-z]{2}\b)/, '$1\u00a0');
}

/** "Prins Bernhardlaan 124": the number stays with the last word of the street. */
export function streetText(street: string): string {
  return street.replace(/ (?=\d)/g, '\u00a0');
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
