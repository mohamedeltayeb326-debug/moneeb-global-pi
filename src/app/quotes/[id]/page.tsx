'use client';
import { useCallback, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLang } from '../../LangProvider';
import { useMt } from '../../market-i18n';

type QuoteView = {
  status: string; section: string; product: string; quantity: string; unit: string;
  price_per_unit: number | null; price_unit: string | null; currency: string | null;
  valid_until: string | null; price_note: string | null; total: string | null;
};

export default function QuoteVerifyPage() {
  const { lang } = useLang();
  const mt = useMt();
  const m = mt.qv;
  const { id: quoteId } = useParams();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<QuoteView | null>(null);
  const [err, setErr] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    const tk = phone.trim();
    if (!tk) { setErr(m.phoneRequired); return; }
    const digits = tk.replace(/\D/g, '');
    if (digits.length < 9) { setErr(m.invalidPhone); return; }
    setLoading(true);
    try {
      const r = await fetch('/api/quotes/verify', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quote_id: quoteId, phone: tk }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setErr(m.notFound); return; }
      setData(j as QuoteView);
    } catch { setErr(m.notFound); } finally { setLoading(false); };
  };

  return (
    <div className="container narrow section">
      <div className="page-head"><h1>{m.title}</h1><p className="muted small">{m.sub}</p></div>

      {!data ? (
        <form className="form" onSubmit={submit} style={{ marginTop: 20 }}>
          <label className="field">{m.phoneLabel} <input name="phone" type="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={m.phonePh} required autoComplete="tel" /></label>
          {err && <div className={`alert alert-err`} style={{ marginTop: 12 }}>{err}</div>}
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>{loading ? m.checking : m.checkBtn}</button>
          <p className="muted small" style={{ marginTop: 12 }}>{m.note}</p>
        </form>
      ) : (
        <div className="panel panel-g" style={{ marginTop: 20, textAlign: 'start' }}>
          <h2 style={{ marginTop: 0 }}>{m.result}</h2>
          <div className="row2"><strong>{m.product}</strong><span>{data.product}</span></div>
          <div className="row2"><strong>{m.section}</strong><span>{data.section}</span></div>
          <div className="row2"><strong>{m.qty}</strong><span>{data.quantity} {data.unit === 'ton' ? (lang === 'ar' ? 'طن' : 'ton') : data.unit === 'kg' ? (lang === 'ar' ? 'كجم' : 'kg') : data.unit === 'piece' ? (lang === 'ar' ? 'قطعة' : 'piece') : data.unit}</span></div>
          {data.status === 'quoted' ? (
            <>
              <div className="row2"><strong>{m.price}</strong><span dir="ltr">{Number(data.price_per_unit ?? 0).toFixed(2)} {data.currency} / {data.price_unit === 'ton' ? (lang === 'ar' ? 'طن' : 'ton') : data.price_unit === 'kg' ? (lang === 'ar' ? 'كجم' : 'kg') : data.price_unit === 'piece' ? (lang === 'ar' ? 'قطعة' : 'piece') : data.price_unit}</span></div>
              {data.total != null && <div className="row2"><strong>{m.total}</strong><span dir="ltr">{data.total}</span></div>}
              {data.valid_until && <div className="row2"><strong>{m.validUntil}</strong><span>{data.valid_until.slice(0, 10)}</span></div>}
              {data.price_note && <div className="row2"><strong>{m.noteLabel}</strong><span>{data.price_note}</span></div>}
              <p className="small muted">{m.statusQuoted}</p>
            </>
          ) : (
            <p className="small muted">{m.statusPending}</p>
          )}
          <p className="muted small" style={{ marginTop: 12 }}><Link href="/" className="link">{m.back}</Link></p>
        </div>
      )}
    </div>
  );
}
