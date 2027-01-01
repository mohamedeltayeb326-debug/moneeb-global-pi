'use client';
import NotFound from '../../not-found';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePi } from '../../PiProvider';
import { useLang } from '../../LangProvider';
import { useMt } from '../../market-i18n';

type BR = {
  id: string; buyer_uid: string | null; product: string; quantity: number | string; unit: string;
  country: string; delivery_duration: string; specs: string | null; destination: string | null;
  target_price_usd_per_ton: number | null;
  status: 'pending' | 'approved' | 'rejected' | 'closed';
  rejection_reason: string | null; reviewed_by: string | null; reviewed_at: string | null;
  created_at: string;
  buyer_label: string | null; buyer_contact: string | null; source: string | null;
  accounts?: { pi_username: string; display_name: string; country: string; city: string | null; phone: string };
};
type Filter = 'all' | 'pending' | 'approved' | 'rejected' | 'closed';

export default function AdminBuyRequestsPage() {
  const { lang } = useLang();
  const mt = useMt();
  const m = mt.br;
  const { user, token } = usePi();
  const [list, setList] = useState<BR[]>([]);
  const [state, setState] = useState<'idle' | 'loading' | 'forbidden' | 'error' | 'ready'>('idle');
  const [filter, setFilter] = useState<Filter>('pending');
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState('');
  const [working, setWorking] = useState<string | null>(null);
  const [publish, setPublish] = useState<{ product: string; quantity: string; unit: string; country: string; deliveryDuration: string; specs: string; destination: string; buyerLabel: string; buyerContact: string; targetPriceUsdPerTon: string }>({
    product: '', quantity: '', unit: 'ton', country: '', deliveryDuration: '', specs: '', destination: '', buyerLabel: '', buyerContact: '', targetPriceUsdPerTon: '',
  });

  const load = useCallback(async () => {
    const tk = token();
    if (!tk) return;
    setState('loading');
    try {
      const r = await fetch('/api/admin/buy-requests', { headers: { Authorization: `Bearer ${tk}` }, cache: 'no-store' });
      if (r.status === 401 || r.status === 403) { setState('forbidden'); return; }
      if (!r.ok) { setState('error'); return; }
      setList(((await r.json()).buyRequests as BR[]) ?? []);
      setState('ready');
    } catch { setState('error'); }
  }, [token]);

  useEffect(() => { if (user) void load(); }, [user?.uid, load]);

  const act = async (id: string, action: string) => {
    const tk = token();
    if (!tk) return;
    setMsg('');
    setWorking(id);
    try {
      const b: Record<string, unknown> = { action };
      if (action === 'reject') b.reason = (reasons[id] ?? '').trim();
      const r = await fetch(`/api/admin/buy-requests/${encodeURIComponent(id)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` },
        body: JSON.stringify(b),
      });
      if (!r.ok) setMsg(m.actionErr);
      else await load();
    } catch { setMsg(m.actionErr); } finally { setWorking(null); }
  };

  const handlePublish = async () => {
    const tk = token();
    if (!tk) return;
    setMsg('');
    setWorking('publish');
    try {
      const r = await fetch('/api/admin/buy-requests', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` },
        body: JSON.stringify({
          product: publish.product.trim(),
          quantity: publish.quantity,
          unit: publish.unit,
          country: publish.country.trim(),
          deliveryDuration: publish.deliveryDuration.trim(),
          specs: publish.specs.trim() || null,
          destination: publish.destination.trim() || null,
          buyerLabel: publish.buyerLabel.trim() || null,
          buyerContact: publish.buyerContact.trim() || null,
          targetPriceUsdPerTon: publish.targetPriceUsdPerTon || undefined,
        }),
      });
      if (!r.ok) { setMsg(m.publishErr); setWorking(null); return; }
      setMsg(m.publishSuccess);
      setPublish({ product: '', quantity: '', unit: 'ton', country: '', deliveryDuration: '', specs: '', destination: '', buyerLabel: '', buyerContact: '', targetPriceUsdPerTon: '' });
      await load();
    } catch { setMsg(m.publishErr); } finally { setWorking(null); }
  };

  if (!user) return <NotFound />;
  if (state === 'idle' || state === 'loading') return <div className="container section center muted">{m.loading}</div>;
  if (state === 'forbidden') return <NotFound />;
  if (state === 'error') return <div className="container narrow section center"><h2>{m.loadErr}</h2></div>;

  const shown = list.filter((r) => filter === 'all' || r.status === filter);
  const filters: [Filter, string][] = [['all', m.fAll], ['pending', m.fPending], ['approved', m.fApproved], ['rejected', m.fRejected], ['closed', m.fClosed]];

  return (
    <div className="container section">
      <div className="page-head"><h1>{m.title}</h1><p><Link href="/admin" className="link">← الحسابات</Link></p></div>
      <div className="checks" style={{ marginBottom: 16 }}>
        {filters.map(([k, label]) => (<button key={k} type="button" className={`check ${filter === k ? 'on' : ''}`} onClick={() => setFilter(k)}>{label}</button>))}
      </div>
      <div style={{ marginBottom: 16, padding: 12, border: '1px solid var(--border, #ddd)', borderRadius: 8, background: 'var(--card, #fff)' }}>
        <h3 style={{ margin: '0 0 8px 0', fontSize: 14 }}>{m.publishTitle}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
          <div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishProduct}</label><select className="mini-input" value={publish.product} onChange={(e) => setPublish((p) => ({ ...p, product: e.target.value }))}><option value="">—</option>{['white-sesame', 'red-sesame', 'gum-arabic', 'peanuts', 'hibiscus', 'baobab', 'adasia', 'senna', 'dried-lemon'].map((p) => (<option key={p} value={p}>{p}</option>))}</select></div>
          <div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishQuantity}</label><input className="mini-input" type="number" step="0.001" value={publish.quantity} onChange={(e) => setPublish((p) => ({ ...p, quantity: e.target.value }))} /></div>
          <div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishUnit}</label><select className="mini-input" value={publish.unit} onChange={(e) => setPublish((p) => ({ ...p, unit: e.target.value }))}><option value="ton">ton</option><option value="kg">kg</option></select></div>
          <div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishCountry}</label><input className="mini-input" value={publish.country} onChange={(e) => setPublish((p) => ({ ...p, country: e.target.value }))} /></div>
          <div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishDuration}</label><input className="mini-input" value={publish.deliveryDuration} onChange={(e) => setPublish((p) => ({ ...p, deliveryDuration: e.target.value }))} /></div>
          <div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishSpecs}</label><input className="mini-input" value={publish.specs} onChange={(e) => setPublish((p) => ({ ...p, specs: e.target.value }))} /></div>
          <div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishDestination}</label><input className="mini-input" value={publish.destination} onChange={(e) => setPublish((p) => ({ ...p, destination: e.target.value }))} /></div>
          <div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishBuyer}</label><input className="mini-input" value={publish.buyerLabel} onChange={(e) => setPublish((p) => ({ ...p, buyerLabel: e.target.value }))} /></div>
          <div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishContact}</label><input className="mini-input" value={publish.buyerContact} onChange={(e) => setPublish((p) => ({ ...p, buyerContact: e.target.value }))} /></div>
<div><label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>{m.publishTargetPrice}</label><input className="mini-input" type="number" step="0.01" value={publish.targetPriceUsdPerTon} onChange={(e) => setPublish((p) => ({ ...p, targetPriceUsdPerTon: e.target.value }))} /></div>
        </div>
        <div style={{ marginTop: 8 }}>
          <button className="btn btn-primary" disabled={working === 'publish'} onClick={handlePublish}>{working === 'publish' ? m.loading : m.publishBtn}</button>
        </div>
      </div>
      {msg && <div className="alert alert-err" style={{ marginBottom: 12 }}>{msg}</div>}
      {shown.length === 0 ? <p className="center muted">{m.empty}</p> : (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>{m.thId}</th><th>{m.thProduct}</th><th>{m.thQty}</th><th>{m.thUnit}</th><th>Target Price</th><th>{m.thCountry}</th><th>{m.thDuration}</th><th>{m.thBuyer}</th><th>{m.thContact}</th><th>{m.thStatus}</th><th>{m.thActions}</th></tr></thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id}>
                  <td data-label={m.thId} dir="ltr">{r.id}</td>
                  <td data-label={m.thProduct}>{r.product}</td>
                  <td data-label={m.thQty} dir="ltr">{r.quantity}</td>
                  <td data-label={m.thUnit}>{r.unit}</td>
                  <td data-label="Target Price" dir="ltr">{r.target_price_usd_per_ton != null ? r.target_price_usd_per_ton.toLocaleString('en-US') : '—'}</td>
                  <td data-label={m.thCountry}>{r.country}</td>
                  <td data-label={m.thDuration}>{r.delivery_duration}</td>
                  <td data-label={m.thBuyer}>{r.source === 'admin' ? (r.buyer_label ?? '—') : (r.accounts?.pi_username ?? '—')}</td>
                  <td data-label={m.thContact}>{r.source === 'admin' ? (r.buyer_contact ?? '—') : (r.accounts?.phone ?? '—')}</td>
                  <td data-label={m.thStatus}><span className={`pill ${r.status === 'approved' ? 'pill-ok' : r.status === 'rejected' ? 'pill-bad' : 'pill-gold'}`}>{m[`status${r.status.charAt(0).toUpperCase() + r.status.slice(1)}`]}</span>{r.rejection_reason ? <><br /><span className="small">{r.rejection_reason}</span></> : null}</td>
                  <td data-label={m.thActions}>
                    <div className="act">
                      {r.status !== 'approved' && <button className="btn btn-primary btn-sm" disabled={working !== null} onClick={() => void act(r.id, 'approve')}>{m.approve}</button>}
                      {r.status !== 'rejected' && (
                        <>
                          <input className="mini-input" placeholder={m.reasonPh} value={reasons[r.id] ?? ''} onChange={(e) => setReasons((s) => ({ ...s, [r.id]: e.target.value }))} />
                          <button className="btn btn-gold btn-sm" disabled={working !== null || (reasons[r.id] ?? '').trim().length < 3} onClick={() => void act(r.id, 'reject')}>{m.reject}</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
