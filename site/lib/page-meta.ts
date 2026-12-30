// What a page tells a search engine about itself, and a message that carries its link: its title, its description, its one
// address and its picture. Every page a visitor may
// find uses pageMeta(); the checkout and its confirmation use hiddenMeta() (nobody should land in an empty cart).
import type { Metadata } from 'next';
import { site } from '@/content/meta';

/** "/garantie" → "https://www.toprhododendrons.nl/garantie/": the address the export writes, with its slash; a file keeps its name */
export const absoluteUrl = (path: string) => new URL(/\/$|\.\w+$/.test(path) ? path : `${path}/`, site.url).href;

type Words = { title: string; description: string };

/** the picture beside a shared link, 1200 × 630 (scripts/build-share.mjs): the field, or a variety's flower and bush */
export const fieldPicture = { src: '/share/veld.jpg', alt: 'Het rhododendronveld van Top Rhododendrons, in bloei' };
export const varietyPicture = (v: { slug: string; name: string }) => ({ src: `/share/${v.slug}.jpg`, alt: `Rhododendron ${v.name}: bloem en struik` });

/** Next replaces the whole openGraph of the layout by a page's own, so each page gets all of it */
export const shared = (path?: string, picture = fieldPicture): Metadata['openGraph'] => ({
  siteName: site.name,
  locale: 'nl_NL',
  type: 'website',
  url: path && absoluteUrl(path),
  images: [{ url: absoluteUrl(picture.src), width: 1200, height: 630, alt: picture.alt }],
});

/** the canonical address leaves out what follows a "?": the sizes of the price list (?maat=60-80) are one page */
export const pageMeta = (path: string, { title, description }: Words, picture = fieldPicture): Metadata => ({
  title,
  description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: shared(path, picture),
});

/** stays out of the search results after the launch too, whatever site.indexable says */
export const hiddenMeta = ({ title, description }: Words): Metadata => ({ title, description, robots: { index: false, follow: false } });
