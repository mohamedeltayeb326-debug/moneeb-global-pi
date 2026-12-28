'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePi } from '../PiProvider';
import { useAccount } from '../AccountProvider';
import { useLang } from '../LangProvider';
import { t } from '../translations';
import { cropIds, nameOf } from '../productNames';

type BR = {
  id: string; product: string; quantity: number | string; unit: string;
  country: string; delivery_duration: string; specs: string | null; destination: string | null;
  status: string; created_at: string;
};

const initialForm = { product: '', quantity: '', unit: 'ton' as const, country: '', deliveryDuration: '', specs: '', destination: '' };

export default function BuyRequestsPage() {
  const { lang } = useLang();
  const tr = t[lang];
  const { user, token } = usePi();
  const { account } = useAccount();
  const isBuyer = Boolean(account && account.role === 'buyer');

  const [list, setList] = useState<BR[]>([]);
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [form, setForm] = useState({ ...initialForm });
  const [msg, setMsg] = useState('');
  const [working, setWorking] = useState(false);

  const load = useCallback(async () => {
    setState('loading');
    try {
      const r = await fetch('/api/buy-requests', { cache: 'no-store' });
      if (!r.ok) { setState('error'); return; }
      setList((await r.json()).buyRequests ?? []);
      setState('ready');
    } catch { setState('error'); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const change = (k: keyof typeof initialForm, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setMsg('');
    setWorking(true);
    try {
      const r = await fetch('/api/buy-requests', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          product: form.product, quantity: form.quantity, unit: form.unit,
          country: form.country, deliveryDuration: form.deliveryDuration,
          specs: form.specs || undefined, destination: form.destination || undefined,
        }),
      });
      if (!r.ok) { setMsg(tr.orderErr || 'فشل الإرسال'); return; }
      setForm({ ...initialForm });
      void load();
    } catch { setMsg(tr.orderErr || 'فشل الإرسال'); } finally { setWorking(false); }
  };

  if (state === 'idle' || state === 'loading') return <div className="container section center muted">…</div>;
  if (state === 'error') return <div className="container narrow section center"><h2>{tr.errT}</h2><p>{tr.errD}</p></div>;

  return (
    <div className="container section">
      <h2>{tr.buyRequests}</h2>
      <p className="muted small">{tr.buyRequestsHint}</p>

      {isBuyer ? (
        <>
          <h3>{tr.postBuyRequest}</h3>
          <form onSubmit={submit} className="grid" style={{ gap: 10, marginBottom: 24 }}>
            <select required value={form.product} onChange={(e) => change('product', e.target.value)}>
              <option value="">{tr.choose}</option>
              {cropIds.map((c) => (
                <option key={c} value={c}>{nameOf(c, lang)}</option>
              ))}
            </select>
            <input required type="number" step="0.001" placeholder="10" value={form.quantity} onChange={(e) => change('quantity', e.target.value)} />
            <select value={form.unit} onChange={(e) => change('unit', e.target.value as any)}>
              <option value="ton">طن</option>
              <option value="kg">كجم</option>
            </select>
            <input required placeholder={tr.pCountry} value={form.country} onChange={(e) => change('country', e.target.value)} />
            <input required placeholder={tr.pDeliveryDuration} value={form.deliveryDuration} onChange={(e) => change('deliveryDuration', e.target.value)} />
            <input placeholder={tr.pSpecs} value={form.specs} onChange={(e) => change('specs', e.target.value)} />
            <input placeholder={tr.pDestination} value={form.destination} onChange={(e) => change('destination', e.target.value)} />
            <button type="submit" className="btn btn-gold" disabled={working}>{tr.submitBuyRequest}</button>
          </form>
          {msg && <div className="alert alert-err">{msg}</div>}
        </>
      ) : (
        <p className="muted small">{tr.signInToPost}</p>
      )}

      <h3>{tr.openBuyRequests}</h3>
      {list.length === 0 ? <p className="center muted">لا توجد طلبات شراء منشورة حالياً.</p> : (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>المنتج</th><th>الكمية</th><th>الوحدة</th><th>الدولة</th><th>مدة التسليم</th><th>تاريخ النشر</th></tr></thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.id}>
                  <td>{r.product}</td>
                  <td dir="ltr">{r.quantity}</td>
                  <td>{r.unit}</td>
                  <td>{r.country}</td>
                  <td>{r.delivery_duration}</td>
                  <td dir="ltr">{new Date(r.created_at).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
