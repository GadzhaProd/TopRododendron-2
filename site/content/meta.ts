// Site-level metadata, from the mockup's index.html <head>. The production URL is provisional until the domain is settled.
export const site = {
  /** Flip to true when the public site launches. */
  indexable: false,
  name: 'Top Rhododendrons',
  url: 'https://www.toprhododendrons.nl',
  title: 'Top Rhododendrons | Kwekerij in Otterlo, sinds 2001',
  description:
    'Rhododendrons van de kweker: zeven soorten van 40 tot 225 cm, vers gerooid met kluit, met 3 maanden aangroeigarantie. Familiekwekerij in Otterlo sinds 2001; bezorgd in heel Nederland of af te halen in Wekerom.',
} as const;

/** The 404 page has no mockup; its text was written on 20.12.2026 on the owner's instruction. */
export const notFound = {
  /** the root layout adds "| Top Rhododendrons" */
  meta: { title: 'Pagina niet gevonden', description: 'Deze pagina bestaat niet. Alle soorten, maten en prijzen vindt u in het assortiment.' },
  title: 'Deze pagina bestaat niet.',
  lead: 'Misschien is de link verouderd, of staat er een tikfout in het adres. Alle soorten, maten en prijzen vindt u in het assortiment.',
  primary: { label: 'Naar het assortiment', href: '/assortiment' },
  secondary: { label: 'Naar de homepage', href: '/' },
} as const;
