// What a page tells a search engine about itself: its title, its description and its one address. Every page a visitor may
// find uses pageMeta(); the checkout and its confirmation use hiddenMeta() (nobody should land in an empty cart).
import type { Metadata } from 'next';
import { site } from '@/content/meta';

/** "/garantie" → "https://www.toprhododendrons.nl/garantie/": the address the export writes, with its slash; a file keeps its name */
export const absoluteUrl = (path: string) => new URL(/\/$|\.\w+$/.test(path) ? path : `${path}/`, site.url).href;

type Words = { title: string; description: string };

/** the canonical address leaves out what follows a "?": the sizes of the price list (?maat=60-80) are one page */
export const pageMeta = (path: string, { title, description }: Words): Metadata => ({
  title,
  description,
  alternates: { canonical: absoluteUrl(path) },
});

/** stays out of the search results after the launch too, whatever site.indexable says */
export const hiddenMeta = ({ title, description }: Words): Metadata => ({ title, description, robots: { index: false, follow: false } });
