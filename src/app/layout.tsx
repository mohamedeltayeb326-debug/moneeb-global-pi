import './globals.css';
import type { Metadata, Viewport } from 'next';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFab from './WhatsAppFab';
import { LangProvider } from './LangProvider';
import { PiProvider } from './PiProvider';
import { AccountProvider } from './AccountProvider';
import { SITE_URL } from './products';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MONEEB GLOBAL – Sudan Agro',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" translate="no">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <LangProvider>
          <PiProvider>
            <AccountProvider>
              <Header />
              <main>{children}</main>
              <Footer />
              <WhatsAppFab />
            </AccountProvider>
          </PiProvider>
        </LangProvider>
      </body>
    </html>
  );
}
