// The nursery, a variety and the substrate in schema.org's words, for search engines (components/JsonLd.tsx). Everything
// comes from content/, so a price changes here with the page. Only what the page itself says: no reviews (there are none)
// and no stock (the owner has not said that everything is always there).
import { site } from '@/content/meta';
import { addresses, email, instagram, nursery, openingHours, phone, routes } from '@/content/site';
import { sizesOf, substrate, type Variety } from '@/content/varieties';
import { absoluteUrl } from './page-meta';

const CONTEXT = 'https://schema.org';
const COMPANY = `${absoluteUrl(routes.home)}#bedrijf`;

const offer = (url: string, price: number) => ({
  '@type': 'Offer',
  url,
  price: price.toFixed(2),
  priceCurrency: 'EUR',
  itemCondition: `${CONTEXT}/NewCondition`,
  seller: { '@id': COMPANY },
});

/** One variety is a group of products that differ in size; each size has its own price and its own address (?maat=60-80). */
export function varietyData(v: Variety) {
  const url = absoluteUrl(routes.variety(v.slug));
  const name = `Rhododendron ${v.name}`;
  const image = [v.photos.bush, v.photos.flower].map(p => absoluteUrl(p.src));
  return {
    '@context': CONTEXT,
    '@type': 'ProductGroup',
    '@id': `${url}#plant`,
    productGroupID: v.slug,
    name,
    description: v.about,
    url,
    image,
    variesBy: `${CONTEXT}/size`,
    hasVariant: sizesOf(v).map(size => ({
      '@type': 'Product',
      // the line of the cart (lib/cart.ts, lineKey)
      sku: `${v.slug}-${size.id}`,
      name: `${name}, ${size.label}`,
      description: v.about,
      image,
      size: size.label,
      offers: offer(`${url}?maat=${size.id}`, size.price),
    })),
  };
}

export function substrateData(description: string) {
  const url = absoluteUrl(routes.substraat);
  return {
    '@context': CONTEXT,
    '@type': 'Product',
    '@id': `${url}#substraat`,
    sku: substrate.slug,
    name: `${substrate.name}, ${substrate.bagLong}`,
    description,
    url,
    image: absoluteUrl(substrate.photo.src),
    offers: offer(url, substrate.price),
  };
}

const DAYS: Record<string, string> = {
  Maandag: 'Monday',
  Dinsdag: 'Tuesday',
  Woensdag: 'Wednesday',
  Donderdag: 'Thursday',
  Vrijdag: 'Friday',
  Zaterdag: 'Saturday',
  Zondag: 'Sunday',
};

const postal = ({ street, postcode, city }: { street: string; postcode?: string; city: string }) => ({
  '@type': 'PostalAddress',
  streetAddress: street,
  postalCode: postcode,
  addressLocality: city,
  addressCountry: 'NL',
});

/** The company with its office, and the nursery itself: where a visitor comes, and when it is open. */
export function nurseryData() {
  const url = absoluteUrl(routes.home);
  const telephone = phone.call.href.replace('tel:', '');
  return {
    '@context': CONTEXT,
    '@graph': [
      {
        '@type': 'Organization',
        '@id': COMPANY,
        name: nursery.name,
        url,
        logo: absoluteUrl('/img/logo/apple-touch-icon.png'),
        foundingDate: String(nursery.since),
        founder: { '@type': 'Person', name: nursery.founder },
        telephone,
        email: email.display,
        address: postal(addresses.office.parts),
        identifier: { '@type': 'PropertyValue', propertyID: 'KvK', value: nursery.kvk },
        sameAs: [instagram.href],
      },
      {
        '@type': 'GardenStore',
        '@id': `${url}#kwekerij`,
        name: nursery.name,
        description: site.description,
        url,
        image: absoluteUrl('/img/hero-field.jpg'),
        parentOrganization: { '@id': COMPANY },
        telephone,
        email: email.display,
        address: postal(addresses.field.parts),
        geo: { '@type': 'GeoCoordinates', ...addresses.field.geo },
        openingHoursSpecification: openingHours.days.flatMap(({ day, hours }) => {
          const [opens, closes] = hours.split('–');
          return closes ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: `${CONTEXT}/${DAYS[day]}`, opens, closes }] : [];
        }),
      },
      { '@type': 'WebSite', '@id': `${url}#website`, name: site.name, url, inLanguage: 'nl', publisher: { '@id': COMPANY } },
    ],
  };
}
