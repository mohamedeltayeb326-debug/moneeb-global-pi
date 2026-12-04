'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function OrderForm() {
  const params = useSearchParams();
  const product = params.get('product') || '';
  const names: any = {
    'white-sesame': 'سمسم أبيض',
    'red-sesame': 'سمسم أحمر',
    'gum-arabic': 'صمغ عربي',
    'hibiscus': 'كركديه',
    'peanuts': 'فول سوداني',
    'urea': 'يوريا 46%',
    'npk': 'NPK 15-15-15',
    'dap': 'داب DAP',
    'tractor': 'تراكتور زراعي',
    'harvester': 'حصادة سمسم',
    'pump': 'مضخة مياه',
    'gedaref': 'أرض القضارف - 100 فدان',
    'gezira': 'أرض الجزيرة - 50 فدان',
    'northern': 'أرض الشمالية - 200 فدان',
  };
  const productName = names[product] || product || 'منتج من سودان أجرو';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [qty, setQty] = useState('1');
  const [done, setDone] = useState(false);

  function send(e: any) {
    e.preventDefault();
    if (!name || !phone) { alert('من فضلك اكتب اسمك ورقم الواتساب'); return; }
    const msg = 'طلب جديد من سودان أجرو - المنتج: ' + productName + ' - الاسم: ' + name + ' - الواتساب: ' + phone + ' - الكمية: ' + qty;
    const url = 'https://wa.me/?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
    setDone(true);
  }

  if (done) {
    return (
      <main dir="rtl" style={{ maxWidth: '600px', margin: '0 auto', padding: '30px 20px', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
        <h1 style={{ color: '#1a5c2a' }}>تم استلام طلبك! ✅</h1>
        <p style={{ fontSize: '17px' }}>شكراً {name}، سنتصل بك على واتساب {phone} بخصوص: {productName}</p>
        <a href="/" style={{ color: '#1a5c2a' }}>← العودة للمحاصيل الرئيسية</a>
      </main>
    );
  }

  return (
    <main dir="rtl" style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#1a5c2a' }}>اطلب الآن</h1>
      <p style={{ textAlign: 'center', fontSize: '17px' }}>المنتج: <b>{productName}</b></p>
      <form onSubmit={send} style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label>الاسم الكامل<input value={name} onChange={(e: any) => setName(e.target.value)} placeholder="مثال: محمد أحمد" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', marginTop: '6px' }} /></label>
        <label>رقم الواتساب<input value={phone} onChange={(e: any) => setPhone(e.target.value)} placeholder="مثال: +249912345678" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', marginTop: '6px' }} /></label>
        <label>الكمية<input value={qty} onChange={(e: any) => setQty(e.target.value)} placeholder="مثال: 10 طن أو 1 قطعة" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', marginTop: '6px' }} /></label>
        <button type="submit" style={{ background: '#1a5c2a', color: '#fff', padding: '12px', borderRadius: '8px', border: 'none', fontSize: '16px', cursor: 'pointer' }}>إرسال الطلب عبر واتساب</button>
      </form>
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <a href="/" style={{ color: '#1a5c2a', textDecoration: 'none' }}>← العودة للمحاصيل الرئيسية</a>
      </div>
    </main>
  );
}

export default function OrderPage() {
  return (
    <Suspense>
      <OrderForm />
    </Suspense>
  );
}