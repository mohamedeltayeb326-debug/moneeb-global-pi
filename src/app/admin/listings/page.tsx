'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePi } from '../../PiProvider';
import { useLang } from '../../LangProvider';
import { useMt } from '../../market-i18n';
import { nameOf } from '../../productNames';

type L = {
  id: string; crop: string; title: string | null; region: string; quantity: number; unit: string; status: 'pending' | 'approved' | 'rejected' | 'paused'; rejectReason: string | null;
  supplier: { piUsername: string; name: string; country: string; identityVerified: boolean; suspended: boolean } | null;
};
type Filter = 'all' | 'pending' | 'approved' | 'rejected' | 'paused';

export default function AdminListingsPage() {
  const { lang } = useLang();
  const mt = useMt();
  const m = mt.al;
  const { user, ready, busy, signIn, token } = usePi();
  const [list, setList] = useState<L[]>([]);
  const [state, setState] = useState<'idle' | 'loading' | 'forbidden' | 'error' | 'ready'>('idle');
  const [filter, setFilter] = useState<Filter>('pending');
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const tk = token();
    if (!tk) return;
    setState('loading');
    try {
      const r = await fetch('/api/admin/listings', { headers: { Authorization: `Bearer ${tk}` }, cache: 'no-store' });
      if (r.status === 401 || r.status === 403) { setState('forbidden'); return; }
      if (!r.ok) { setState('error'); return; }
      setList(((await r.json()).listings as L[]) ?? []);
      setState('ready');
    } catch { setState('error'); }
  }, [token]);

  useEffect(() => {
    if (user) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  const act = async (id: string, action: string, extra: Record<string, unknown> = {}) => {
    const tk = token();
    if (!tk) return;
    setMsg('');
    try {
      const r = await fetch(`/api/admin/listings/${id}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` }, body: JSON.stringify({ action, ...extra }) });
      if (!r.ok) setMsg(m.actionErr); else await load();
    } catch { setMsg(m.actionErr); }
  };

  if (!user) return (<div className="container narrow section center"><h1>{m.title}</h1><button className="btn btn-pi" onClick={() => void signIn()} disabled={!ready || busy}>π Pi</button></div>);
  if (state === 'idle' || state === 'loading') return <div className="container section center muted">…</div>;
  if (state === 'forbidden') return <div className="container narrow section center"><h2>{mt.adm.notAuth}</h2></div>;
  if (state === 'error') return <div className="container narrow section center"><h2>{mt.adm.loadErr}</h2></div>;

  const shown = list.filter((l) => filter === 'all' || l.status === filter);
  const filters: [Filter, string][] = [['pending', m.fPending], ['approved', m.fApproved], ['rejected', m.fRejected], ['paused', m.fPaused], ['all', m.fAll]];

  return (
    <div className="container section">
      <div className="page-head"><h1>{m.title}</h1><p><Link href="/admin" className="link">{m.accounts}</Link></p></div>
      <div className="checks" style={{ marginBottom: 16 }}>
        {filters.map(([k, label]) => (<button key={k} type="button" className={`check ${filter === k ? 'on' : ''}`} onClick={() => setFilter(k)}>{label}</button>))}
      </div>
      {msg && <div className="alert alert-err" style={{ marginBottom: 12 }}>{msg}</div>}
      {shown.length === 0 ? <p className="center muted">{m.empty}</p> : (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>{m.thCrop}</th><th>{m.thSupplier}</th><th>{m.thQty}</th><th>{m.thRegion}</th><th>{m.thStatus}</th><th>{m.thActions}</th></tr></thead>
            <tbody>
              {shown.map((l) => (
                <tr key={l.id}>
                  <td data-label={m.thCrop}>{l.title || nameOf(l.crop, lang)}</td>
                  <td data-label={m.thSupplier}>{l.supplier ? <>@{l.supplier.piUsername}<br /><span className="muted small">{l.supplier.name}</span>{!l.supplier.identityVerified && <><br /><span className="pill pill-bad">{m.needsId}</span></>}</> : '—'}</td>
                  <td data-label={m.thQty}>{l.quantity} {l.unit}</td>
                  <td data-label={m.thRegion}>{l.region}</td>
                  <td data-label={m.thStatus}><span className={`pill ${l.status === 'approved' ? 'pill-ok' : l.status === 'rejected' ? 'pill-bad' : 'pill-gold'}`}>{mt.ls.status[l.status]}</span>{l.rejectReason ? <><br /><span className="small">{l.rejectReason}</span></> : null}</td>
                  <td data-label={m.thActions}>
                    <div className="act">
                      {l.status !== 'approved' && <button className="btn btn-primary btn-sm" onClick={() => act(l.id, 'approve')}>{m.approve}</button>}
                      {l.status === 'approved' && <button className="btn btn-ghost-dark btn-sm" onClick={() => act(l.id, 'unapprove')}>{m.unapprove}</button>}
                      {l.status !== 'rejected' && (<>
                        <input className="mini-input" placeholder={m.reasonPh} value={reasons[l.id] ?? ''} onChange={(e) => setReasons((r) => ({ ...r, [l.id]: e.target.value }))} />
                        <button className="btn btn-gold btn-sm" onClick={() => { const rs = (reasons[l.id] ?? '').trim(); if (rs.length < 3) { setMsg(m.reasonNeeded); return; } void act(l.id, 'reject', { reason: rs }); }}>{m.reject}</button>
                      </>)}
                      <button className="btn btn-ghost-dark btn-sm" onClick={() => { if (window.confirm(m.confirmDelete)) void act(l.id, 'delete'); }}>{m.del}</button>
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
