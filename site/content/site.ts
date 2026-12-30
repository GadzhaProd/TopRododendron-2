// Site-wide facts: the nursery, contact lines, addresses, opening hours, navigation.
// Everything a visitor reads in the header, the phone menu and the footer comes from here.
// Source: the approved mockup (index.html header and footer) and PRODUCT.md.

export const nursery = {
  name: 'Top Rhododendrons',
  founder: 'Gert Top',
  since: 2001,
  place: 'Otterlo',
  region: 'Veluwe',
  kvk: '82480273',
} as const;

export const phone = {
  /** the main line: "Bellen" */
  call: { label: 'Bellen', display: '06 20 10 43 12', href: 'tel:+31620104312' },
  /** the WhatsApp line */
  whatsapp: { label: 'WhatsApp', display: '06 20 29 78 49', href: 'https://wa.me/31620297849' },
} as const;

export const email = { display: 'info@toprhododendrons.nl', href: 'mailto:info@toprhododendrons.nl' } as const;

export const instagram = { display: '@toprhododendrons', href: 'https://www.instagram.com/toprhododendrons' } as const;

export const addresses = {
  field: {
    label: 'Kwekerij · bezoek en afhalen',
    display: 'Apeldoornseweg, Wekerom',
    /** the same for search engines (lib/structured-data.ts); the place is the one the route below leads to */
    parts: { street: 'Apeldoornseweg', city: 'Wekerom' },
    geo: { latitude: 52.0914891, longitude: 5.7283254 },
    href: 'https://www.google.com/maps/dir/?api=1&destination=52.0914891%2C5.7283254',
  },
  office: {
    label: 'Kantoor',
    display: 'Esserbroekweg 2, 6731 DB Otterlo',
    parts: { street: 'Esserbroekweg 2', postcode: '6731 DB', city: 'Otterlo' },
    href: 'https://www.google.com/maps/search/?api=1&query=Esserbroekweg%202%2C%206731%20DB%20Otterlo',
  },
} as const;

export const openingHours = {
  heading: 'Openingstijden kwekerij',
  days: [
    { day: 'Maandag', hours: '08:00–17:00' },
    { day: 'Dinsdag', hours: '08:00–17:00' },
    { day: 'Woensdag', hours: '08:00–17:00' },
    { day: 'Donderdag', hours: '08:00–17:00' },
    { day: 'Vrijdag', hours: '08:00–17:00' },
    { day: 'Zaterdag', hours: '09:00–13:00' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],
  note: 'Zonder afspraak welkom',
} as const;

export const largerSizesId = 'grotere-maten';

/** Routes of the site. One place, so a page never hard-codes another page's path. */
export const routes = {
  home: '/',
  assortiment: '/assortiment',
  variety: (slug: string) => `/assortiment/${slug}`,
  /** the line about the sizes on request, on the page of a variety */
  largerSizes: (slug: string) => `/assortiment/${slug}#${largerSizesId}`,
  substraat: '/substraat',
  plantgids: '/plantgids',
  groothandel: '/groothandel',
  bestellen: '/bestellen',
  bedankt: '/bestellen/bedankt',
  garantie: '/garantie',
  voorwaarden: '/voorwaarden',
  privacy: '/privacy',
  annuleren: '/annuleren',
  garantiePdf: '/aangroeigarantie.pdf',
  /** sections of the homepage that other pages link to */
  overOns: '/#waarom',
  contact: '/#kweker',
  hoeBestellen: '/#hoe',
  calculator: '/#haag',
} as const;

/** The words of the breadcrumb on the inner pages. */
export const breadcrumb = { label: 'Kruimelpad', home: 'Home' } as const;

export type NavItem = { label: string; href: string };

/** The five items of the header menu (desktop) and the phone menu (without "Contact" there). */
export const mainNav: NavItem[] = [
  { label: 'Planten', href: routes.assortiment },
  { label: 'Over ons', href: routes.overOns },
  { label: 'Advies', href: routes.plantgids },
  { label: 'Groothandel', href: routes.groothandel },
  { label: 'Contact', href: routes.contact },
];

/** Pages whose hero has its own order button ([data-hero-cta]); there the header's "Bestellen" waits until it has
 *  scrolled away. On every other page the header shows it at once. */
export const heroCtaRoutes: string[] = ['/'];

/** The checkout: no "Bestellen" in the header or the phone menu there (it leads to the catalogue; mockup). */
export const noOrderRoutes: string[] = [routes.bestellen, routes.bedankt];

export const header = {
  homeLabel: 'Top Rhododendrons, naar de homepage',
  navLabel: 'Hoofdnavigatie',
  order: { label: 'Bestellen', href: routes.assortiment },
  callLabel: `Bel de kweker: ${phone.call.display}`,
  cart: { label: 'Winkelwagen', empty: 'leeg' },
  menu: {
    open: 'Menu openen',
    close: 'Menu sluiten',
    label: 'Menu',
    /** after "Menu openen", where the menu button carries the count (the phone) */
    count: (n: number) => `, ${n} in winkelwagen`,
  },
} as const;

export const footer = {
  srHeading: 'Contact en praktische informatie',
  contactHeading: 'Contact',
  emailLabel: 'E-mail',
  addressesHeading: 'Adressen',
  kvkLabel: 'KvK-nummer',
  menuHeading: 'Menu',
  menuLabel: 'Menu in de voettekst',
  menu: [
    { label: 'Planten', href: routes.assortiment },
    { label: 'Substraat', href: routes.substraat },
    { label: 'Over ons', href: routes.overOns },
    { label: 'Advies', href: routes.plantgids },
    { label: 'Groothandel', href: routes.groothandel },
    { label: 'Contact', href: routes.contact },
  ] as NavItem[],
  serviceHeading: 'Service',
  serviceLabel: 'Service',
  service: [
    { label: 'Aangroeigarantie', href: routes.garantie },
    { label: 'Hoe bestellen', href: routes.hoeBestellen },
    { label: 'Algemene voorwaarden', href: routes.voorwaarden },
    { label: 'Koop ongedaan maken', href: routes.annuleren },
    { label: 'Privacy', href: routes.privacy },
  ] as NavItem[],
  payHeading: 'Betalen',
} as const;

/** Logo files in /public/img/logo (r13 "01 lijn"; the wordmark is outlined, not a web font). */
export const logo = {
  header: { src: '/img/logo/top-rhododendrons-web.svg', width: 208, height: 42 },
  footer: { src: '/img/logo/top-rhododendrons-web-wit.svg', width: 218, height: 44 },
  wordmark: { src: '/img/logo/top-rhododendrons-naam-wit.svg', width: 1147, height: 72 },
} as const;
