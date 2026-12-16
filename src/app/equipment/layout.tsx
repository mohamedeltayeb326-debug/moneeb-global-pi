import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Agricultural Equipment',
  description: 'Tractors, harvesters and solar water pumps with warranty, delivered from Port Sudan across Sudan.',
  alternates: { canonical: '/equipment' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
