'use client';
import NotFound from '../../not-found';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePi } from '../../PiProvider';
import { useLang } from '../../LangProvider';
import { useMt } from '../../market-i18n';

type Q = {
  id: string; section: string; product: string; quantity: string; unit: string;
  status: 'pending' | 'quoted' | 'closed'; buyer_name: string; buyer_phone: string;
  country: string; city: string; notes: string | null; created_at: string;
};
type Filter = 'all' | 'pending' | 'quoted' | 'closed';

export default function AdminQuotesPage() {
  const { lang } = useLang();
  const mt = useMt();
  const m = mt.aq;
  const { user, token } = usePi();
  const [list, setList] = useState<Q[]>([]);
  const [state, setState] = useState<'idle' | 'loading' | 'forbidden' | 'error' | 'ready'>('idle');
  const [filter, setFilter] = useState<Filter>('all');
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const tk = token();
    if (!tk) return;
    setState('loading');
    try {
      const r = await fetch('/api/admin/quotes', { headers: { Authorization: `Bearer ${tk}` }, cache: 'no-store' });
      if (r.status === 401 || r.status === 403) { setState('forbidden'); return; }
      if (!r.ok) { setState('error'); return; }
      setList(((await r.json()).quotes as Q[]) ?? []);
      setState('ready');
    } catch { setState('error'); }
  }, [token]);

  useEffect(() => {
    if (user) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  const act = async (id: string, status: string) => {
    const tk = token();
    if (!tk) return;
    setMsg('');
    try {
      const r = await fetch(`/api/admin/quotes/${encodeURIComponent(id)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` },
        body: JSON.stringify({ status }),
      });
      if (!r.ok) setMsg(m.actionErr); else await load();
    } catch { setMsg(m.actionErr); }
  };

  if (!user) return <NotFound />;
  if (state === 'idle' || state === 'loading') return <div className="container section center muted">…</div>;
  if (state === 'forbidden') return <NotFound />;
  if (state === 'error') return <div className="container narrow section center"><h2>{mt.adm.loadErr}</h2></div>;

  const shown = list.filter((q) => filter === 'all' || q.status === filter);
  const filters: [Filter, string][] = [['all', m.fAll], ['pending', m.fPending], ['quoted', m.fQuoted], ['closed', m.fClosed]];

  return (
    <div className="container section">
      <div className="page-head"><h1>{m.title}</h1><p><Link href="/admin" className="link">{m.listings}</Link></p></div>
      <div className="checks" style={{ marginBottom: 16 }}>
        {filters.map(([k, label]) => (<button key={k} type="button" className={`check ${filter === k ? 'on' : ''}`} onClick={() => setFilter(k)}>{label}</button>))}
      </div>
      {msg && <div className="alert alert-err" style={{ marginBottom: 12 }}>{msg}</div>}
      {shown.length === 0 ? <p className="center muted">{m.empty}</p> : (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>{m.thId}</th><th>{m.thSection}</th><th>{m.thProduct}</th><th>{m.thQty}</th><th>{m.thUnit}</th><th>{m.thStatus}</th><th>{m.thBuyer}</th><th>{m.thPhone}</th><th>{m.thLocation}</th><th>{m.thNotes}</th><th>{m.thActions}</th></tr></thead>
            <tbody>
              {shown.map((q) => (
                <tr key={q.id}>
                  <td data-label={m.thId} dir="ltr">{q.id}</td>
                  <td data-label={m.thSection}>{q.section}</td>
                  <td data-label={m.thProduct}>{q.product}</td>
                  <td data-label={m.thQty}>{q.quantity}</td>
                  <td data-label={m.thUnit}>{q.unit}</td>
                  <td data-label={m.thStatus}><span className={`pill ${q.status === 'quoted' ? 'pill-ok' : q.status === 'closed' ? 'pill-bad' : 'pill-gold'}`}>{m[`status${q.status.charAt(0).toUpperCase() + q.status.slice(1)}`]}</span></td>
                  <td data-label={m.thBuyer}>{q.buyer_name}</td>
                  <td data-label={m.thPhone} dir="ltr">{q.buyer_phone}</td>
                  <td data-label={m.thLocation}>{[q.city, q.country].filter(Boolean).join(', ')}</td>
                  <td data-label={m.thNotes} className="small">{q.notes || '—'}</td>
                  <td data-label={m.thActions}>
                    <div className="act">
                      {shownStatusActions(q)}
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

  function shownStatusActions(q: Q) {
    const opts: { value: string; label: string }[] = [];
    if (q.status !== 'quoted') opts.push({ value: 'quoted', label: m.statusQuoted });
    if (q.status !== 'closed') opts.push({ value: 'closed', label: m.statusClosed });
    if (q.status !== 'pending') opts.push({ value: 'pending', label: m.statusPending });
    return opts.map((o) => (
      <button key={o.value} type="button" className="btn btn-ghost-dark btn-sm" onClick={() => void act(q.id, o.value)}>{o.label}</button>
    ));
  }
}
