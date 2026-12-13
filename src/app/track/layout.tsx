import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Track Your Shipment', description: 'Follow your shipment from the farm to Port Sudan with your tracking code.' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
