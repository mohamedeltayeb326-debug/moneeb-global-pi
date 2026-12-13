import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MONEEB GLOBAL – Sudan Agro',
    short_name: 'Sudan Agro',
    description: 'Sudanese agricultural exports with Pi sign-in, Pi payments and shipment tracking.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fbfcfa',
    theme_color: '#14532d',
    icons: [{ src: '/images/logo.png', sizes: 'any', type: 'image/png' }],
  };
}
