export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://moneeb-global-pi.vercel.app/sitemap.xml',
  };
}