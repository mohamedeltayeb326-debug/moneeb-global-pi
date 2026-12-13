import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/invoice', '/track', '/api/'] },
    sitemap: 'https://moneeb-global-pi.vercel.app/sitemap.xml',
  };
}
