export default function LandsPage() {
  const items = [
    { id: 'gedaref', name: 'أرض القضارف - 100 فدان', desc: 'أرض خصبة للسمسم والذرة في القضارف، قريبة من الطريق الرئيسي، بها بئر مياه', price: 'السعر عند الطلب', img: '/images/gedaref.jpg' },
    { id: 'gezira', name: 'أرض الجزيرة - 50 فدان', desc: 'أرض مروية في مشروع الجزيرة، مناسبة للكركديه والفول السوداني والخضروات', price: 'السعر عند الطلب', img: '/images/gezira.jpg' },
    { id: 'northern', name: 'أرض الشمالية - 200 فدان', desc: 'أرض على النيل في الشمالية، مناسبة للقمح والتمور، مع طاقة شمسية', price: 'السعر عند الطلب', img: '/images/northern.jpg' },
  ];

  return (
    <main dir="rtl" style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a5c2a', marginBottom: '8px' }}>الأراضي الزراعية</h1>
        <p style={{ fontSize: '17px', color: '#555' }}>أراضي موثقة بأوراق رسمية، معاينة قبل الشراء، من بورتسودان إلى كل ولايات السودان</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {items.map((p) => (
          <div key={p.id} style={{ border: '1px solid #e5e5e5', borderRadius: '12px', overflow: 'hidden', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ height: '180px', overflow: 'hidden', background: '#f3f3f3', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
              {p.img ? <img src={p.img} alt={p.name} style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} /> : 'صورة الأراضي قريباً'}
            </div>
            <div style={{ padding: '14px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '6px' }}>{p.name}</h3>
              <p style={{ fontSize: '13px', color: '#777', marginBottom: '10px', minHeight: '36px' }}>{p.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', color: '#1a5c2a' }}>{p.price}</span>
                <a href={'/order?product=' + p.id} style={{ background: '#1a5c2a', color: '#fff', padding: '8px 16px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px' }}>اطلب الآن</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <a href="/" style={{ color: '#1a5c2a', textDecoration: 'none' }}>← العودة للمحاصيل الرئيسية</a>
      </div>
    </main>
  );
}