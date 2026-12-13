import './globals.css';
import type { Metadata, Viewport } from 'next';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFab from './WhatsAppFab';
import { LangProvider } from './LangProvider';
import { PiProvider } from './PiProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://moneeb-global-pi.vercel.app'),
  title: { default: 'MONEEB GLOBAL – Sudan Agro | Sudanese crops, ordered and paid with Pi', template: '%s | MONEEB GLOBAL' },
  description:
    'Order authentic Sudanese sesame, gum arabic, peanuts, hibiscus, equipment and fertilizers. Sign in and pay a reservation deposit with Pi, then track your shipment from the farm to Port Sudan.',
  other: { google: 'notranslate' },
  openGraph: {
    title: 'MONEEB GLOBAL – Sudan Agro',
    description: 'Sudanese agricultural exports with Pi sign-in, Pi payments and shipment tracking.',
    images: ['/images/logo.png'],
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#14532d' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" translate="no">
      <body>
        <LangProvider>
          <PiProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <WhatsAppFab />
          </PiProvider>
        </LangProvider>
      </body>
    </html>
  );
}
