import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fertilizers',
  description: 'Certified fertilizers (urea, NPK, DAP) delivered from Port Sudan across Sudan.',
  alternates: { canonical: '/fertilizers' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
