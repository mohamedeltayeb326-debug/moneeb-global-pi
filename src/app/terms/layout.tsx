import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'How MONEEB GLOBAL acts as a connector between buyers and sellers, Pi-only payments, indicative prices and account use.',
  alternates: { canonical: '/terms' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}