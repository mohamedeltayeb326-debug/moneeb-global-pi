import CatalogPage from '../CatalogPage';

export default function EquipmentPage() {
  return (
    <CatalogPage
      section="equipment"
      items={[
        { id: 'tractor', img: '/images/tractor.jpg', price: 'onRequest' },
        { id: 'harvester', img: '/images/harvester.jpg', price: 'onRequest' },
        { id: 'pump', img: '/images/pump.jpg', price: 'onRequest' },
      ]}
    />
  );
}
