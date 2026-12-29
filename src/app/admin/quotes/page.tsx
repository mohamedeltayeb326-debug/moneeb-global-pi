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
  price_per_unit?: number | null; price_unit?: string | null; currency?: string | null;
  valid_until?: string | null; price_note?: string | null;
};
type Filter = 'all' | 'pending' | 'quoted' | 'closed';
type Draft = { price: string; priceUnit: string; currency: string; validUntil: string; priceNote: string };

export default function AdminQuotesPage() {
  const { lang } = useLang();
  const mt = useMt();
  const m = mt.aq;
  const { user, token } = usePi();
  const [list, setList] = useState<Q[]>([]);
  const [state, setState] = useState<'idle' | 'loading' | 'forbidden' | 'error' | 'ready'>('idle');
  const [filter, setFilter] = useState<Filter>('all');
  const [msg, setMsg] = useState('');
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});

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

  const act = async (id: string, status: string, draft?: Draft) => {
    const tk = token();
    if (!tk) return;
    setMsg('');
    try {
      const body: Record<string, unknown> = { status };
      if (status === 'quoted' && draft) {
        body.price_per_unit = Number(draft.price);
        body.price_unit = draft.priceUnit;
        body.currency = draft.currency;
        body.valid_until = draft.validUntil || null;
        body.price_note = draft.priceNote || null;
      }
      const r = await fetch(`/api/admin/quotes/${encodeURIComponent(id)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` },
        body: JSON.stringify(body),
      });
      if (!r.ok) setMsg(m.actionErr); else { await load(); setDrafts((d) => { const n = { ...d }; delete n[id]; return n; }); }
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
            <thead><tr><th>{m.thId}</th><th>{m.thSection}</th><th>{m.thProduct}</th><th>{m.thQty}</th><th>{m.thUnit}</th><th>{m.thStatus}</th><th>{m.thPrice}</th><th>{m.thBuyer}</th><th>{m.thPhone}</th><th>{m.thLocation}</th><th>{m.thNotes}</th><th>{m.thActions}</th></tr></thead>
            <tbody>
              {shown.map((q) => (
                <tr key={q.id}>
                  <td data-label={m.thId} dir="ltr">{q.id}</td>
                  <td data-label={m.thSection}>{q.section}</td>
                  <td data-label={m.thProduct}>{q.product}</td>
                  <td data-label={m.thQty}>{q.quantity}</td>
                  <td data-label={m.thUnit}>{q.unit}</td>
                  <td data-label={m.thStatus}><span className={`pill ${q.status === 'quoted' ? 'pill-ok' : q.status === 'closed' ? 'pill-bad' : 'pill-gold'}`}>{m[`status${q.status.charAt(0).toUpperCase() + q.status.slice(1)}`]}</span></td>
                  <td data-label={m.thPrice} className="small" dir="ltr">
                    {q.price_per_unit != null && q.price_unit && q.currency
                      ? `${Number(q.price_per_unit).toFixed(2)} ${q.price_unit.toUpperCase()} ${q.currency}${q.valid_until ? ` • حتى ${q.valid_until.slice(0, 10)}` : ''}`
                      : '—'}
                  </td>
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
    const drafting = Boolean(drafts[q.id]);
    const dr = drafts[q.id] ?? { price: '', priceUnit: 'piece', currency: 'USD', validUntil: '', priceNote: '' };
    const onChange = (k: keyof Draft, v: string) => setDrafts((d) => ({ ...d, [q.id]: { ...d[q.id], [k]: v } }));

    const baseOpts = [
      { value: 'closed', label: m.statusClosed, disabled: q.status === 'closed' },
      { value: 'pending', label: m.statusPending, disabled: q.status === 'pending' },
    ];
    const quoteBtn = q.status !== 'quoted' ? (
      <button key="quote" type="button" className="btn btn-primary btn-sm" disabled={drafting} onClick={() => setDrafts((d) => ({ ...d, [q.id]: { ...dr } }))}>{m.statusQuoted}</button>
    ) : null;

    if (drafting) {
      return (
        <div className="act" style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' }}>
          <label className="field small" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {m.pricePerUnit}<input className="mini-input" dir="ltr" type="number" step="0.0000001" min="0" value={dr.price} onChange={(e) => onChange('price', e.target.value)} required />
          </label>
          <div className="checks" style={{ width: '100%', gap: 8 }}>
            <label className="check" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <input type="radio" name={`pu-${q.id}`} value="ton" checked={dr.priceUnit === 'ton'} onChange={() => onChange('priceUnit', 'ton')} /> {m.unitTon}
            </label>
            <label className="check" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <input type="radio" name={`pu-${q.id}`} value="kg" checked={dr.priceUnit === 'kg'} onChange={() => onChange('priceUnit', 'kg')} /> {m.unitKg}
            </label>
            <label className="check" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <input type="radio" name={`pu-${q.id}`} value="piece" checked={dr.priceUnit === 'piece'} onChange={() => onChange('priceUnit', 'piece')} /> {m.unitPiece}
            </label>
          </div>
          <div className="checks" style={{ width: '100%', gap: 8 }}>
            <label className="check" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <input type="radio" name={`cur-${q.id}`} value="USD" checked={dr.currency === 'USD'} onChange={() => onChange('currency', 'USD')} /> USD
            </label>
            <label className="check" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <input type="radio" name={`cur-${q.id}`} value="Pi" checked={dr.currency === 'Pi'} onChange={() => onChange('currency', 'Pi')} /> Pi
            </label>
          </div>
          <label className="field small" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {m.validUntil}<input className="mini-input" dir="ltr" type="date" value={dr.validUntil} onChange={(e) => onChange('validUntil', e.target.value)} required />
          </label>
          <label className="field small" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {m.priceNote}<textarea className="mini-input" rows={2} value={dr.priceNote} onChange={(e) => onChange('priceNote', e.target.value)} placeholder={m.priceNotePh} />
          </label>
          <div style={{ width: '100%', display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => void act(q.id, 'quoted', dr)}>{m.confirm}</button>
            <button type="button" className="btn btn-ghost-dark btn-sm" onClick={() => setDrafts((d) => { const n = { ...d }; delete n[q.id]; return n; })}>{m.cancel}</button>
          </div>
        </div>
      );
    }

    return (
      <div className="act">
        {quoteBtn}
        {baseOpts.map((o) => (
          <button key={o.value} type="button" className="btn btn-ghost-dark btn-sm" disabled={o.disabled} onClick={() => void act(q.id, o.value)}>{o.label}</button>
        ))}
      </div>
    );
  }
}
