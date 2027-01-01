'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePi } from '../PiProvider';
import { useAccount } from '../AccountProvider';
import { useLang } from '../LangProvider';
import { t } from '../translations';
import { cropIds, nameOf } from '../productNames';
import { PI_USD_REFERENCE } from '../products';

type BR = {
  id: string; product: string; quantity: number | string; unit: string;
  country: string; delivery_duration: string; specs: string | null; destination: string | null; target_price_usd_per_ton: number | null;
  status: string; created_at: string;
};

const initialForm = { product: '', quantity: '', unit: 'ton' as const, country: '', deliveryDuration: '', specs: '', destination: '', targetPriceUsdPerTon: '' };

export default function BuyRequestsPage() {
  const { lang } = useLang();
  const tr = t[lang];
  const { user, token } = usePi();
  const { account } = useAccount();
  const isBuyer = Boolean(account && account.role === 'buyer');
  const isSupplier = Boolean(account && account.role === 'supplier');

  const [list, setList] = useState<BR[]>([]);
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [form, setForm] = useState({ ...initialForm });
  const [offerOpen, setOfferOpen] = useState<string | null>(null);
  const [offerForm, setOfferForm] = useState({ priceUsdPerTon: '', quantityOffered: '', deliveryDuration: '', notes: '' });
  const [offerMsg, setOfferMsg] = useState('');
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
    const tk = token();
    if (!tk) return;
    setMsg('');
    setWorking(true);
    try {
      const r = await fetch('/api/buy-requests', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` },
        body: JSON.stringify({
          product: form.product, quantity: form.quantity, unit: form.unit,
          country: form.country, deliveryDuration: form.deliveryDuration,
          specs: form.specs || undefined, destination: form.destination || undefined,
          targetPriceUsdPerTon: form.targetPriceUsdPerTon || undefined,
        }),
      });
      if (!r.ok) { setMsg(tr.orderErr || 'فشل الإرسال'); return; }
      setForm({ ...initialForm });
      void load();
    } catch { setMsg(tr.orderErr || 'فشل الإرسال'); } finally { setWorking(false); }
  };

  const piEquivalent = (usd: number) => (usd / PI_USD_REFERENCE).toFixed(2);

  const submitOffer = async (r: BR, e: React.FormEvent) => {
    e.preventDefault();
    const tk = token();
    if (!tk) return;
    setOfferMsg('');
    setWorking(true);
    try {
      const res = await fetch(`/api/buy-requests/${r.id}/offers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` },
        body: JSON.stringify({
          priceUsdPerTon: Number(offerForm.priceUsdPerTon),
          quantityOffered: Number(offerForm.quantityOffered),
          deliveryDuration: offerForm.deliveryDuration,
          notes: offerForm.notes || undefined,
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        if (j?.error === 'offer_exists') setOfferMsg(tr.alreadyOffered);
        else setOfferMsg(tr.offerFailed);
        return;
      }
      setOfferMsg(tr.offerSent);
      setOfferOpen(null);
      setOfferForm({ priceUsdPerTon: '', quantityOffered: '', deliveryDuration: '', notes: '' });
    } catch { setOfferMsg(tr.offerFailed); } finally { setWorking(false); }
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
              <option value="ton">{tr.unitTon}</option>
              <option value="kg">{tr.unitKg}</option>
            </select>
            <div style={{ width: '100%' }}>
              <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{tr.targetPriceLabel}</label>
              <input required type="number" step="0.01" placeholder="1700" style={{ width: '100%' }} value={form.targetPriceUsdPerTon} onChange={(e) => change('targetPriceUsdPerTon', e.target.value)} />
              {Number(form.targetPriceUsdPerTon) > 0 && (
                <div className="muted small">{tr.targetPriceHint.replace('{pi}', piEquivalent(Number(form.targetPriceUsdPerTon)))}</div>
              )}
            </div>
            <input required placeholder={tr.pCountry} value={form.country} onChange={(e) => change('country', e.target.value)} />
            <input required placeholder={tr.pDeliveryDuration} value={form.deliveryDuration} onChange={(e) => change('deliveryDuration', e.target.value)} />
            <input placeholder={tr.pSpecs} value={form.specs} onChange={(e) => change('specs', e.target.value)} />
            <input placeholder={tr.pDestination} value={form.destination} onChange={(e) => change('destination', e.target.value)} />
            <button type="submit" className="btn btn-gold" disabled={working}>{tr.submitBuyRequest}</button>
          </form>
          {msg && <div className="alert alert-err">{msg}</div>}
        </>
      ) : account ? (
        <p className="muted small">{tr.postAsBuyerOnly}</p>
      ) : user ? (
        <p className="muted small">{tr.completeBuyerProfile} <Link href="/account">{tr.goToAccount}</Link></p>
      ) : (
        <p className="muted small">{tr.signInToPost}</p>
      )}

      <h3>{tr.openBuyRequests}</h3>
      {list.length === 0 ? (
        <p className="center muted">{tr.noBuyRequests}</p>
      ) : (
        <div className="tbl-wrap">
          {list.map((r) => (
            <article key={r.id} className="br-card">
              <div className="br-kv"><span className="k">{tr.productLabel}</span><span className="v">{nameOf(r.product, lang)}</span></div>
              <div className="br-kv"><span className="k">{tr.quantityLabel}</span><span className="v">{r.quantity} {r.unit === 'ton' ? tr.unitTon : tr.unitKg}</span></div>
              <div className="br-kv"><span className="k">{tr.countryLabel}</span><span className="v">{r.country}</span></div>
              <div className="br-kv"><span className="k">{tr.deliveryLabel}</span><span className="v">{r.delivery_duration}</span></div>
              {r.target_price_usd_per_ton != null && (
                <div className="br-kv"><span className="k">{tr.targetPriceLabel}</span><span className="v" dir="ltr">{r.target_price_usd_per_ton.toLocaleString('en-US')} {tr.fobUsdTon} / {piEquivalent(r.target_price_usd_per_ton)} Pi/ton</span></div>
              )}
              {r.destination && (
                <div className="br-kv"><span className="k">{tr.destinationLabel}</span><span className="v">{r.destination}</span></div>
              )}
              {r.specs && (
                <div className="br-kv"><span className="k">{tr.specsLabel}</span><span className="v">{r.specs}</span></div>
              )}
              <div className="br-kv"><span className="k">{tr.publishedLabel}</span><span className="v" dir="ltr">{new Date(r.created_at).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US')}</span></div>
              {isSupplier && (
                <>
                  <button className="btn btn-gold" onClick={() => setOfferOpen(offerOpen === r.id ? null : r.id)}>{tr.submitOffer}</button>
                  {offerOpen === r.id && (
                    <form onSubmit={(e) => submitOffer(r, e)} className="grid" style={{ gap: 10, marginTop: 12 }}>
                      <input required type="number" step="0.01" placeholder="1700" value={offerForm.priceUsdPerTon} onChange={(e) => setOfferForm((f) => ({ ...f, priceUsdPerTon: e.target.value }))} />
                      {Number(offerForm.priceUsdPerTon) > 0 && (
                        <div className="muted small">{tr.piEquivalentHint.replace('{pi}', piEquivalent(Number(offerForm.priceUsdPerTon)))}</div>
                      )}
                      <input required type="number" step="0.001" placeholder="10" value={offerForm.quantityOffered} onChange={(e) => setOfferForm((f) => ({ ...f, quantityOffered: e.target.value }))} />
                      <input required placeholder={tr.pDeliveryDuration} value={offerForm.deliveryDuration} onChange={(e) => setOfferForm((f) => ({ ...f, deliveryDuration: e.target.value }))} />
                      <textarea placeholder={tr.lNotes} value={offerForm.notes} onChange={(e) => setOfferForm((f) => ({ ...f, notes: e.target.value }))} />
                      <button type="submit" className="btn btn-gold" disabled={working}>{tr.submitOffer}</button>
                    </form>
                  )}
                </>
              )}
              {offerMsg && <div className="alert alert-err">{offerMsg}</div>}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
