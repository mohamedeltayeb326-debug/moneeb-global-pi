import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Place an Order',
  description: 'Order Sudanese crops and pay with Pi, or request a quote for equipment, fertilizers and land.',
  alternates: { canonical: '/order' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
