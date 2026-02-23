import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop | Select Start Gaming - Gaming PCs, Consoles, Peripherals',
  description:
    'Premium gaming equipment in Antigua. Gaming PCs, consoles, peripherals, and accessories. Dual currency (USD/XCD). Free shipping on orders over $200.',
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
