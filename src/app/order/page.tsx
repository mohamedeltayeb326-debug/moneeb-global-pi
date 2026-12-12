"use client";

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

const products: Record<string, string> = {
  "white-sesame": "سمسم أبيض",
  "red-sesame": "سمسم أحمر",
  "gum-arabic": "صمغ عربي",
  "hibiscus": "كركديه",
  "peanuts": "فول سوداني",
  "baobab": "تبلدي / قنقليز",
  "adasia": "عدسية / لوبيا",
  "senna": "سنا مكي",
  "dried-lemon": "ليمون مجفف","tractor": "تراكتور زراعي",
"plow": "محرات / ديسك",
"pump": "مضخة مياه",
"harvester": "حصادة",
"seeder": "بذارة",
"sprayer": "رشاش مبيدات",
"buy-land": "شراء أرض زراعية",
"rent-land": "إيجار أرض زراعية",
"sell-land": "بيع أرض زراعية",
"agri-investment": "استثمار زراعي",
};
function OrderFormInner() {
const searchParams = useSearchParams();
const productKey = searchParams.get('product') || '';
const productName = products[productKey] || productKey || '';
  const [form, setForm] = useState({
    name: '',
    phone: '',
    country: '',
    city: '',
    product: productName,
    quantity: '',
    notes: '',
  });const quantityHint =
  form.product.includes('أرض') || form.product.includes('استثمار')
    ? 'مثال: 100 فدان'
    : form.product.includes('تراكتور') || form.product.includes('مضخة') || form.product.includes('حصادة') || form.product.includes('محرات') || form.product.includes('بذارة') || form.product.includes('رشاش')
    ? 'مثال: 1 قطعة'
    : 'مثال: 10 طن';

  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // التحقق - كل الحقول مطلوبة
    if (!form.name.trim()) {
      setError('من فضلك أدخل الاسم الكامل');
      return;
    }
    if (!form.phone.trim() || form.phone.trim().length < 9) {
      setError('رقم الهاتف غير صحيح - يجب أن يكون 9 أرقام على الأقل');
      return;
    }
    if (!form.country.trim()) {
      setError('من فضلك أدخل الدولة');
      return;
    }
    if (!form.city.trim()) {
      setError('من فضلك أدخل المدينة');
      return;
    }
    if (!form.product.trim()) {
      setError('من فضلك اختر المنتج');
      return;
    }
    if (!form.quantity.trim()) {
      setError('من فضلك أدخل الكمية المطلوبة');
      return;
    }

    setError('');

    const msg = `طلب جديد من Sudan Agro 🌾

الاسم: ${form.name}
الهاتف: ${form.phone}
الدولة: ${form.country}
المدينة: ${form.city}
المنتج: ${form.product}
الكمية: ${form.quantity}
ملاحظات: ${form.notes || 'لا توجد'}`;

    const whatsappNumber = '905550654473';
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px',
    marginBottom: '12px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '16px',
    boxSizing: 'border-box',
    direction: 'rtl',
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 20, direction: 'rtl', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#1a5c2a' }}>نموذج الطلب - Sudan Agro</h1>
      <p style={{ textAlign: 'center', color: '#666' }}>املأ كل الحقول المطلوبة لإرسال طلبك عبر واتساب</p>

      {error && (
        <div style={{ background: '#ffe6e6', color: '#d00', padding: 12, borderRadius: 8, marginBottom: 16, textAlign: 'center' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <label>الاسم الكامل *</label>
        <input name="name" value={form.name} onChange={handleChange} placeholder="اكتب اسمك الكامل" style={inputStyle} required />

        <label>رقم الهاتف / واتساب *</label>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="مثال: 90555xxxxxx" style={inputStyle} required />

        <label>الدولة *</label>
        <input name="country" value={form.country} onChange={handleChange} placeholder="مثال: السعودية" style={inputStyle} required />

        <label>المدينة *</label>
        <input name="city" value={form.city} onChange={handleChange} placeholder="مثال: الرياض" style={inputStyle} required />

        <label>المنتج *</label>
        <select name="product" value={form.product} onChange={handleChange} style={inputStyle} required>
          <option value="">اختر المنتج</option>
          {Object.values(products).map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        <label>الكمية المطلوبة *</label>
        <input name="quantity" value={form.quantity} onChange={handleChange} placeholder={quantityHint} style={inputStyle} required />

        <label>ملاحظات</label>
        <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="أي تفاصيل إضافية (اختياري)" style={{ ...inputStyle, minHeight: 80 }} />

        <button type="submit" style={{ width: '100%', padding: 14, background: '#1a5c2a', color: '#fff', border: 'none', borderRadius: 8, fontSize: 18, cursor: 'pointer', fontWeight: 'bold' }}>
          إرسال الطلب عبر واتساب
        </button>
      </form>
    </div>
  );
}

export default function OrderForm() {
  return (
    <Suspense fallback={<div style={{ padding: 20, textAlign: 'center' }}>جارٍ تحميل نموذج الطلب...</div>}>
      <OrderFormInner />
    </Suspense>
  );
}