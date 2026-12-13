import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Agricultural Lands', description: 'Buy, rent or sell documented agricultural land in Sudan, or explore agricultural investment.' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
