import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Place an Order', description: 'Order Sudanese crops, equipment or fertilizers. Send via WhatsApp or reserve with a Pi deposit.' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
