'use client';
import NotFound from '../../not-found';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePi } from '../../PiProvider';
import { useLang } from '../../LangProvider';
import { useMt } from '../../market-i18n';

type BR = {
  id: string; buyer_uid: string; product: string; quantity: number | string; unit: string;
  country: string; delivery_duration: string; specs: string | null; destination: string | null;
  status: 'pending' | 'approved' | 'rejected' | 'closed';
  rejection_reason: string | null; reviewed_by: string | null; reviewed_at: string | null;
  created_at: string;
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
      {msg && <div className="alert alert-err" style={{ marginBottom: 12 }}>{msg}</div>}
      {shown.length === 0 ? <p className="center muted">{m.empty}</p> : (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>{m.thId}</th><th>{m.thProduct}</th><th>{m.thQty}</th><th>{m.thUnit}</th><th>{m.thCountry}</th><th>{m.thDuration}</th><th>{m.thStatus}</th><th>{m.thActions}</th></tr></thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id}>
                  <td data-label={m.thId} dir="ltr">{r.id}</td>
                  <td data-label={m.thProduct}>{r.product}</td>
                  <td data-label={m.thQty} dir="ltr">{r.quantity}</td>
                  <td data-label={m.thUnit}>{r.unit}</td>
                  <td data-label={m.thCountry}>{r.country}</td>
                  <td data-label={m.thDuration}>{r.delivery_duration}</td>
                  <td data-label={m.thStatus}><span className={`pill ${r.status === 'approved' ? 'pill-ok' : r.status === 'rejected' ? 'pill-bad' : 'pill-gold'}`}>{m[`status${r.status.charAt(0).toUpperCase() + r.status.slice(1)}`]}</span>{r.rejection_reason ? <><br /><span className="small">{r.rejection_reason}</span></> : null}</td>
                  <td data-label={m.thActions}>
                    <div className="act">
                      {r.status !== 'approved' && <button className="btn btn-primary btn-sm" disabled={working !== null} onClick={() => void act(r.id, 'approve')}>{m.approve}</button>}
                      {r.status !== 'rejected' && (
                        <>
                          <input className="mini-input" placeholder={m.reasonPh} value={reasons[r.id] ?? ''} onChange={(e) => setReasons((s) => ({ ...s, [r.id]: e.target.value }))} />
                          <button className="btn btn-gold btn-sm" disabled={working !== null} onClick={() => { const rs = (reasons[r.id] ?? '').trim(); if (rs.length < 3) { setMsg(m.reasonNeeded); return; } void act(r.id, 'reject'); }}>{m.reject}</button>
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
