import CatalogPage from '../CatalogPage';

// الصور من public/images: gedaref / gezira / northern (الاستثمار يستخدم صورة الحصادة)
export default function LandsPage() {
  return (
    <CatalogPage
      section="lands"
      items={[
        { id: 'buy-land', img: '/images/gedaref.jpg', fallback: '/images/harvester.jpg', price: 'agreement' },
        { id: 'rent-land', img: '/images/gezira.jpg', fallback: '/images/tractor.jpg', price: 'agreement' },
        { id: 'sell-land', img: '/images/northern.jpg', fallback: '/images/pump.jpg', price: 'agreement' },
        { id: 'agri-investment', img: '/images/harvester.jpg', price: 'agreement' },
      ]}
    />
  );
}
