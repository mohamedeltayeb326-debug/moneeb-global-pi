'use client';
import { useState, useEffect } from 'react';
import { t, langs, type Lang } from './translations';

export default function Header() {
  const [lang, setLang] = useState<Lang>('ar');

  useEffect(() => {
    const saved = localStorage.getItem('lang') as Lang | null;
    if (saved) setLang(saved);
    const urlLang = new URLSearchParams(window.location.search).get('lang') as Lang | null;
    if (urlLang) { setLang(urlLang); localStorage.setItem('lang', urlLang); }
  }, []);

  const change = (l: Lang) => { setLang(l); localStorage.setItem('lang', l); };

  const tr = t[lang];
  const items = [
    { name: tr.white, price: '32,500', key: 'white-sesame' },
    { name: tr.red, price: '30,000 SDG', key: 'red-sesame' },
    { name: tr.gum, price: '18,000', key: 'gum-arabic' },
    { name: tr.peanuts, price: '15,500 SDG', key: 'peanuts' },
    { name: tr.hibiscus, price: '12,000 SDG', key: 'hibiscus' },
    { name: tr.baobab, price: '12,000 SDG', key: 'baobab' },
  ];

  return (
    <header style={{ background: '#1a5c2a', color: 'white', padding: '10px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <img src="/images/logo.png" alt="Sudan Agro" style={{ height: 62, width: 62, borderRadius: '50%', background: 'white', padding: 2 }} />
          <span style={{ fontWeight: 'bold' }}>MONEEB GLOBAL - Sudan Agro</span>
        </div>
        <select value={lang} onChange={(e) => change(e.target.value as Lang)} style={{ padding: '6px 10px', borderRadius: 8, border: 'none', fontWeight: 'bold' }}>
          {langs.map((l) => (<option key={l.id} value={l.id}>{l.label}</option>))}
        </select>
      </div>
      <details style={{ position: 'relative', marginTop: 8 }}>
        <summary style={{ cursor: 'pointer', fontSize: 22, listStyle: 'none' }}>☰</summary>
        <div style={{ position: 'absolute', left: 0, top: 48, background: 'white', color: 'black', minWidth: 200, borderRadius: 8, overflow: 'hidden', zIndex: 50 }}>
          <a href="/" style={{ display: 'block', padding: '12px 16px', textDecoration: 'none', color: 'black' }}>{tr.home}</a>
          <a href="/equipment" style={{ display: 'block', padding: '12px 16px', textDecoration: 'none', color: 'black' }}>{tr.equipment}</a>
          <a href="/lands" style={{ display: 'block', padding: '12px 16px', textDecoration: 'none', color: 'black' }}>{tr.lands}</a>
          <a href="/order" style={{ display: 'block', padding: '12px 16px', textDecoration: 'none', color: 'black', fontWeight: 'bold', background: '#F0F7F0' }}>{tr.order}</a>
        </div>
        <div style={{ marginTop: 8, paddingTop: 12, borderTop: '1px solid #eee' }}>
          <div style={{ padding: '0 16px 10px', fontWeight: 'bold', color: '#1a5c2a', fontSize: 14 }}>{tr.prices}</div>
          {items.map((item) => (
            <a key={item.key} href={`/order?product=${item.key}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: '#f8f9f8', margin: '0 8px 6px', borderRadius: 8, textDecoration: 'none', color: 'black' }}>
              <span style={{ fontWeight: 'bold' }}>{item.name}</span>
              <span><span style={{ color: '#1a5c2a', fontWeight: 'bold' }}>{item.price}</span> <span style={{ color: '#888', fontSize: 12 }}>{tr.ton}</span> <span style={{ color: '#1a5c2a', marginRight: 6 }}>→</span></span>
            </a>
          ))}
          <p style={{ fontSize: 12, color: '#888', textAlign: 'center', margin: '4px 0 8px' }}>{tr.click}</p>
        </div>
      </details>
    </header>
  );
}