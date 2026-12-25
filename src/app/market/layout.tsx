import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Agricultural Marketplace',
  description: 'Browse Sudanese crops offered by identity-verified suppliers. Indicative prices in Pi; request a quotation.',
  alternates: { canonical: '/market' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
