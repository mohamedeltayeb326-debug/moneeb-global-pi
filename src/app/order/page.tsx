'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

const products: Record<string, string> = {
  // المحاصيل
  "white-sesame": "سمسم أبيض",
  "red-sesame": "سمسم أحمر",
  "gum-arabic": "صمغ عربي",
  "peanuts": "فول سوداني",
  "hibiscus": "كركديه",
  "baobab": "باوباب",
  "adasia": "عدسية / لوبيا",
  "senna": "سنا مكي",
  "dried-lemon": "ليمون مجفف",
  // المعدات - 3 بس زي صفحة المعدات
  "tractor": "تراكتور زراعي",
  "harvester": "حصادة",
  "pump": "مضخة مياه",
  // الأراضي - عامة لكل السودان
  "buy-land": "شراء أرض زراعية",
  "rent-land": "إيجار أرض زراعية",
  "sell-land": "بيع أرض زراعية",
  "agri-investment": "استثمار زراعي",
};

const equipmentIds = ['tractor', 'harvester', 'pump'];
const landIds = ['buy-land', 'rent-land', 'sell-land', 'agri-investment'];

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
  });

  // الكمية حسب نوع المنتج
  const quantityHint =
    form.product.includes('أرض') || form.product.includes('استثمار')
      ? 'مثال: 100 فدان'
      : form.product.includes('تراكتور') || form.product.includes('مضخة') || form.product.includes('حصادة')
      ? 'مثال: 1 قطعة'
      : 'مثال: 10 طن';

  // فلترة القائمة حسب القسم
  const visibleIds = equipmentIds.includes(productKey)
    ? equipmentIds
    : landIds.includes(productKey)
    ? landIds
    : Object.keys(products).filter((k) => !equipmentIds.includes(k) && !landIds.includes(k));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.country || !form.city || !form.product || !form.quantity) {
      alert('من فضلك املأ كل الحقول المطلوبة');
      return;
    }
    const msg = `طلب جديد من Sudan Agro\n\nالاسم: ${form.name}\nالهاتف / واتساب: ${form.phone}\nالدولة: ${form.country}\nالمدينة: ${form.city}\nالمنتج: ${form.product}\nالكمية المطلوبة: ${form.quantity}\nملاحظات: ${form.notes}`;
    window.open(`https://wa.me/905550654473?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 20, direction: 'rtl' }}>
      <h1 style={{ textAlign: 'center', color: '#14532d' }}>Sudan Agro - نموذج الطلب</h1>
      <p style={{ textAlign: 'center' }}>املأ كل الحقول المطلوبة لإرسال طلبك عبر واتساب</p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
        <label>الاسم الكامل *</label>
        <input name="name" value={form.name} onChange={handleChange} placeholder="اكتب اسمك الكامل" required />

        <label>رقم الهاتف / واتساب *</label>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="مثال: 90555xxxxxx" required />

        <label>الدولة *</label>
        <input name="country" value={form.country} onChange={handleChange} placeholder="مثال: السعودية" required />

        <label>المدينة *</label>
        <input name="city" value={form.city} onChange={handleChange} placeholder="مثال: الرياض" required />

        <label>المنتج *</label>
        <select name="product" value={form.product} onChange={handleChange} required>
          {visibleIds.map((id) => (
            <option key={id} value={products[id]}>{products[id]}</option>
          ))}
        </select>

        <label>الكمية المطلوبة *</label>
        <input name="quantity" value={form.quantity} onChange={handleChange} placeholder={quantityHint} required />

        <label>ملاحظات</label>
        <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="أي تفاصيل إضافية (اختياري)" />

        <button type="submit" style={{ background: '#14532d', color: 'white', padding: 15, border: 'none', borderRadius: 8, fontSize: 16, cursor: 'pointer' }}>
          إرسال الطلب عبر واتساب
        </button>
      </form>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense>
      <OrderFormInner />
    </Suspense>
  );
}