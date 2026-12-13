'use client';
import Link from 'next/link';
import { catalog } from './catalog';
import { useLang } from './LangProvider';
import CardImage from './CardImage';

type Props = {
  section: 'equipment' | 'fertilizers' | 'lands';
  items: { id: string; img?: string; fallback?: string; price: 'onRequest' | 'agreement' }[];
};

export default function CatalogPage({ section, items }: Props) {
  const { lang } = useLang();
  const c = catalog[lang];
  const s = c[section];

  return (
    <div className="container section">
      <div className="page-head">
        <h1>{s.title}</h1>
        <p className="muted">{s.subtitle}</p>
      </div>
      <div className="grid">
        {items.map((p) => {
          const text = s.items[p.id];
          return (
            <div key={p.id} className="card">
              <div className="card-img">
                {p.img ? <CardImage src={p.img} alt={text.name} fallback={p.fallback} /> : c.imageSoon}
              </div>
              <div className="card-body">
                <h3>{text.name}</h3>
                <p className="muted small">{text.desc}</p>
                <div className="card-foot">
                  <span className="price">{p.price === 'agreement' ? c.byAgreement : c.priceOnRequest}</span>
                  <Link href={`/order?product=${p.id}`} className="btn btn-primary btn-sm">{c.orderNow}</Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="center" style={{ marginTop: 30 }}>
        <Link href="/" className="link">{lang === 'ar' ? '→' : '←'} {c.backHome}</Link>
      </p>
    </div>
  );
}
