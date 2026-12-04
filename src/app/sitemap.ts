export default function sitemap() {
  const base = 'https://moneeb-global-pi.vercel.app';
  return [
    { url: base + '/', lastModified: new Date() },
    { url: base + '/fertilizers', lastModified: new Date() },
    { url: base + '/equipment', lastModified: new Date() },
    { url: base + '/lands', lastModified: new Date() },
    { url: base + '/order', lastModified: new Date() },
  ];
}