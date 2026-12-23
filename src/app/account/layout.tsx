import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Account',
  description: 'Create and manage your MONEEB buyer or supplier account.',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
