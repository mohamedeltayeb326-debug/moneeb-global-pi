'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
const names: Record<string, string> = { 'white-sesame': 'سمسم أبيض', 'red-sesame': 'سمسم أحمر', 'gum-arabic': 'صمغ عربي', hibiscus: 'كركديه', peanuts: 'فول سوداني', baobab: 'تبلدي', lobia: 'لوبيا / عدسية', senna: 'سنا', lemon: 'ليمون مجفف' };
const units: Record<string, string> = { 'white-sesame': 'طن', 'red-sesame': 'طن', 'gum-arabic': 'طن', hibiscus: 'طن', peanuts: 'طن', baobab: 'طن', lobia: 'طن', senna: 'طن', lemon: 'طن' };
function OrderForm() {
  const params = useSearchParams();
  const product = params.get('product') || '';
  const productName = names[product] || product || 'منتج';
  const unit = units[product] || 'طن';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [qty, setQty] = useState('1');
  const isValid = name.trim() !== '' && phone.trim().length >= 9 && qty.trim() !== '' && Number(qty) > 0;
  const send = async () => {
    if (!isValid) { alert('من فضلك أكمل كل الخانات: الاسم + رقم الواتساب + الكمية'); return; }
    await supabase.from('customer_orders').insert([{ product: productName, quantity: Number(qty), unit: unit, customer_name: name, customer_phone: phone, customer_city: '', notes: '', whatsapp_sent: true }]);
    const msg = `طلب جديد من موقع سودان أجرو\n\nالمنتج: ${productName}\nالكمية: ${qty} ${unit}\nاسم الزبون: ${name}\nرقم الزبون: ${phone}`;
    window.open(`https://wa.me/905550654473?text=${encodeURIComponent(msg)}`, '_blank');
  };
  return (
    <div style={{ maxWidth: 480, margin: '40px auto', padding: 20, direction: 'rtl', fontFamily: 'sans-serif' }}>
      <h1>اطلب الآن - {productName}</h1>
      <p>الوحدة: {unit}</p>
      <label>الاسم الكامل *</label>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: محمد أحمد" style={{ display: 'block', width: '100%', padding: 12, margin: '8px 0 16px', border: '1px solid #ccc', borderRadius: 8 }} />
      <label>رقم الواتساب *</label>
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="مثال: 249912345678" style={{ display: 'block', width: '100%', padding: 12, margin: '8px 0 16px', border: '1px solid #ccc', borderRadius: 8 }} />
      <label>الكمية ({unit}) *</label>
      <input value={qty} onChange={(e) => setQty(e.target.value)} placeholder="مثال: 1" style={{ display: 'block', width: '100%', padding: 12, margin: '8px 0 16px', border: '1px solid #ccc', borderRadius: 8 }} />
      <button onClick={send} style={{ width: '100%', padding: 14, background: '#16a34a', color: '#fff', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 'bold', cursor: 'pointer' }}>إرسال عبر واتساب + حفظ الطلب</button>
      {!isValid && (<p style={{ color: '#dc2626', marginTop: 12, fontSize: 14 }}>أكمل كل الخانات: الاسم + رقم الواتساب (9 أرقام على الأقل) + الكمية</p>)}
    </div>
  );
}
export default function OrderPage() { return (<Suspense><OrderForm /></Suspense>); }