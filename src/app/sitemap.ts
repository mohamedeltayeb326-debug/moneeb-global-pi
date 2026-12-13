import type { MetadataRoute } from 'next';

const base = 'https://moneeb-global-pi.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/equipment', '/fertilizers', '/lands', '/order', '/privacy'];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: new Date(), changeFrequency: 'weekly', priority: p === '' ? 1 : 0.7 }));
}
