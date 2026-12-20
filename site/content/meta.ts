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

/** The 404 page has no mockup; its two lines are new copy, to be approved by the owner (MIGRATION.md). */
export const notFound = {
  title: 'Deze pagina bestaat niet.',
  cta: { label: 'Bekijk de planten', href: '/assortiment' },
} as const;
