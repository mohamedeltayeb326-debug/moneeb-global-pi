'use client';

import { useState, useEffect } from 'react';
import { t, type Lang } from './translations';

const crops = [
  { id: 'white-sesame', img: '/images/white-sesame.jpg', price: '32,500' },
  { id: 'red-sesame', img: '/images/red-sesame.jpg', price: '30,000 SDG' },
  { id: 'gum-arabic', img: '/images/gum-arabic.jpg', price: '18,000' },
  { id: 'peanuts', img: '/images/peanuts.jpg', price: '15,500 SDG' },
  { id: 'hibiscus', img: '/images/hibiscus.jpg', price: '12,000 SDG' },
  { id: 'baobab', img: '/images/baobab.jpg', price: '12,000 SDG' },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>('ar');

  useEffect(() => {
    const readLang = () => {
      const saved = localStorage.getItem('lang') as Lang | null;
      if (saved) setLang(saved);
    };
    readLang();
    // نتابع تغيير اللغة من الهيدر كل نص ثانية
    const interval = setInterval(readLang, 500);
    window.addEventListener('storage', readLang);
    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', readLang);
    };
  }, []);

  const tr = t[lang];

  const cropNames: Record<string, string> = {
    'white-sesame': tr.white,
    'red-sesame': tr.red,
    'gum-arabic': tr.gum,
    'peanuts': tr.peanuts,
    'hibiscus': tr.hibiscus,
    'baobab': tr.baobab,
  };

  return (
    <div style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}>
      {/* Hero - القسم الأخضر */}
      <section style={{ background: '#1a5c2a', color: 'white', textAlign: 'center', padding: '40px 16px' }}>
        <h1 style={{ fontSize: 32, margin: 0 }}>{tr.heroTitle}</h1>
        <p style={{ fontSize: 16, opacity: 0.9, marginTop: 10 }}>{tr.heroSub}</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
          <a href="https://wa.me/905550654473" target="_blank" style={{ background: '#22c55e', color: 'white', padding: '12px 20px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>
            {tr.track}
          </a>
          <a href="/order" style={{ background: 'white', color: '#1a5c2a', padding: '12px 20px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>
            {tr.orderNowBtn}
          </a>
        </div>
      </section>

      {/* المحاصيل الرئيسية */}
      <section style={{ padding: '30px 16px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: 24 }}>{tr.mainCrops}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginTop: 20 }}>
          {crops.map((c) => (
            <div key={c.id} style={{ border: '1px solid #eee', borderRadius: 12, overflow: 'hidden', background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <img src={c.img} alt={cropNames[c.id]} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
              <div style={{ padding: 14, textAlign: 'center' }}>
                <h3 style={{ margin: '0 0 8px' }}>{cropNames[c.id]}</h3>
                <p style={{ margin: '0 0 12px', color: '#1a5c2a', fontWeight: 'bold' }}>{c.price} {tr.ton}</p>
                <a href={`/order?product=${c.id}`} style={{ display: 'block', background: '#14532d', color: 'white', padding: '10px', borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>
                  {tr.order}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}