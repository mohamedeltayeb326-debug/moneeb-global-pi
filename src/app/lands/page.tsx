import CatalogPage from '../CatalogPage';

// ضع صورك في public/images بهذه الأسماء. حتى ترفعها تُستخدم الصور البديلة الموجودة.
export default function LandsPage() {
  return (
    <CatalogPage
      section="lands"
      items={[
        { id: 'buy-land', img: '/images/land-buy.jpg', fallback: '/images/harvester.jpg', price: 'agreement' },
        { id: 'rent-land', img: '/images/land-rent.jpg', fallback: '/images/tractor.jpg', price: 'agreement' },
        { id: 'sell-land', img: '/images/land-sell.jpg', fallback: '/images/pump.jpg', price: 'agreement' },
        { id: 'agri-investment', img: '/images/land-invest.jpg', fallback: '/images/harvester.jpg', price: 'agreement' },
      ]}
    />
  );
}
