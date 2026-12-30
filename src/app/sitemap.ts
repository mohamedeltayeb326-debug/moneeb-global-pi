import type { MetadataRoute } from 'next';
import { SITE_URL } from './products';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/market', '/equipment', '/fertilizers', '/lands', '/order', '/privacy', '/terms'];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: new Date(), changeFrequency: 'weekly', priority: p === '' ? 1 : 0.7 }));
}
