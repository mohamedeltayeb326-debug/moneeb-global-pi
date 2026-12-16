import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Track Your Shipment',
  description: 'Follow your shipment from the farm to Port Sudan with your tracking code.',
  alternates: { canonical: '/track' },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
