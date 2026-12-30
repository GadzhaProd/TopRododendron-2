// /robots.txt. Never a Disallow before the launch: a search engine that may not open a page does not see its noindex. The
// sitemap is named only once site.indexable is true.
import type { MetadataRoute } from 'next';
import { site } from '@/content/meta';
import { absoluteUrl } from '@/lib/page-meta';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: site.indexable ? absoluteUrl('/sitemap.xml') : undefined };
}
