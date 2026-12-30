// /sitemap.xml: every page a visitor may find. Not here: the checkout, its confirmation and the 404 page.
import type { MetadataRoute } from 'next';
import { routes } from '@/content/site';
import { varieties } from '@/content/varieties';
import { absoluteUrl } from '@/lib/page-meta';

export const dynamic = 'force-static';

const pages = [
  routes.home,
  routes.assortiment,
  ...varieties.map(v => routes.variety(v.slug)),
  routes.substraat,
  routes.plantgids,
  routes.groothandel,
  routes.garantie,
  routes.voorwaarden,
  routes.privacy,
  routes.annuleren,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(path => ({ url: absoluteUrl(path) }));
}
