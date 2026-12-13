import CatalogPage from '../CatalogPage';

export default function FertilizersPage() {
  return (
    <CatalogPage
      section="fertilizers"
      items={[
        { id: 'urea', img: '/images/UREA.webp', price: 'onRequest' },
        { id: 'npk', img: '/images/NPK.webp', price: 'onRequest' },
        { id: 'dap', img: '/images/DAP.webp', price: 'onRequest' },
      ]}
    />
  );
}
