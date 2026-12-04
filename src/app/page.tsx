import { createClient } from '../lib/supabase/client';

export default async function Home() {
  const supabase = createClient();
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('is_main', true)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .limit(5);

  return (
    <main dir="rtl" style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1a5c2a', marginBottom: '8px' }}>منيب جلوبال</h1>
        <p style={{ fontSize: '18px', color: '#555' }}>منصة تجارة المحاصيل السودانية - من المزارع إلى العالم</p>
      </header>

      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#222' }}>المحاصيل الرئيسية</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>محاصيل مختارة متاحة للطلب المباشر بعملة Pi</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {(products || []).map((p: any) => (
          <div key={String(p.id)} style={{ border: '1px solid #e5e5e5', borderRadius: '12px', overflow: 'hidden', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ height: '180px', overflow: 'hidden', background: '#f3f3f3' }}>
              {p.image_url ? (
                <img src={p.image_url} alt={p.name_ar} style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
              ) : (
                <div style={{ height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>لا توجد صورة</div>
              )}
            </div>
            <div style={{ padding: '14px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '6px' }}>{p.name_ar}</h3>
              <p style={{ fontSize: '13px', color: '#777', marginBottom: '10px', minHeight: '36px' }}>{p.description_ar || 'محصول سوداني أصيل، جودة تصدير'}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', color: '#1a5c2a' }}>{p.price_pi ? String(p.price_pi) + ' Pi / طن' : 'السعر عند الطلب'}</span>
                <a href={'/order?product=' + String(p.id)} style={{ background: '#1a5c2a', color: '#fff', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px' }}>اطلب الآن</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <footer style={{ textAlign: 'center', marginTop: '40px', color: '#888', fontSize: '13px' }}>
        MONEEB GLOBAL - Sudan Agro | من القضارف وكردفان إلى ميناء بورتسودان والعالم
      </footer>
    </main>
  );
}