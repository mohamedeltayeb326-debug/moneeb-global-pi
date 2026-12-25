'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePi } from '../PiProvider';
import { useLang } from '../LangProvider';
import { useMt } from '../market-i18n';
import { nameOf } from '../productNames';

type Acc = {
  uid: string; piUsername: string; role: 'buyer' | 'supplier'; displayName: string; companyName: string | null;
  country: string; city: string | null; phone: string; crops: string[];
  identityVerifiedAt: string | null; qualityVerifiedAt: string | null; qualityRef: string | null; suspended: boolean; createdAt: string;
};
type Filter = 'all' | 'pending' | 'verified' | 'suppliers' | 'buyers' | 'suspended';

export default function AdminPage() {
  const { lang } = useLang();
  const mt = useMt();
  const m = mt.adm;
  const { user, ready, busy, signIn, token } = usePi();
  const [list, setList] = useState<Acc[]>([]);
  const [state, setState] = useState<'idle' | 'loading' | 'forbidden' | 'error' | 'ready'>('idle');
  const [filter, setFilter] = useState<Filter>('all');
  const [refs, setRefs] = useState<Record<string, string>>({});
  const [working, setWorking] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const tk = token();
    if (!tk) return;
    setState('loading');
    try {
      const r = await fetch('/api/admin/accounts', { headers: { Authorization: `Bearer ${tk}` }, cache: 'no-store' });
      if (r.status === 401 || r.status === 403) { setState('forbidden'); return; }
      if (!r.ok) { setState('error'); return; }
      setList(((await r.json()).accounts as Acc[]) ?? []);
      setState('ready');
    } catch {
      setState('error');
    }
  }, [token]);

  useEffect(() => {
    if (user) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  const act = async (uid: string, action: string, extra: Record<string, unknown> = {}) => {
    const tk = token();
    if (!tk) return;
    setMsg('');
    setWorking(uid + action);
    try {
      const r = await fetch(`/api/admin/accounts/${encodeURIComponent(uid)}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` }, body: JSON.stringify({ action, ...extra }) });
      if (!r.ok) setMsg(m.actionErr);
      else await load();
    } catch {
      setMsg(m.actionErr);
    } finally {
      setWorking(null);
    }
  };

  if (!user) {
    return (
      <div className="container narrow section center">
        <h1 style={{ color: 'var(--g800)' }}>{m.title}</h1>
        <p className="muted">{m.signinPrompt}</p>
        <button className="btn btn-pi" onClick={() => void signIn()} disabled={!ready || busy}>π Pi</button>
      </div>
    );
  }
  if (state === 'idle' || state === 'loading') return <div className="container section center muted">{m.loading}</div>;
  if (state === 'forbidden') return <div className="container narrow section center"><h2>{m.notAuth}</h2></div>;
  if (state === 'error') return <div className="container narrow section center"><h2>{m.loadErr}</h2></div>;

  const shown = list.filter((a) =>
    filter === 'all' ? true :
    filter === 'pending' ? !a.identityVerifiedAt :
    filter === 'verified' ? Boolean(a.identityVerifiedAt) :
    filter === 'suppliers' ? a.role === 'supplier' :
    filter === 'buyers' ? a.role === 'buyer' : a.suspended);

  const filters: [Filter, string][] = [['all', m.fAll], ['pending', m.fPending], ['verified', m.fVerified], ['suppliers', m.fSuppliers], ['buyers', m.fBuyers], ['suspended', m.fSuspended]];

  return (
    <div className="container section">
      <div className="page-head"><h1>{m.title}</h1><p className="muted small">{shown.length} / {list.length} {m.total}</p><p><Link href="/admin/listings" className="btn btn-gold btn-sm">{mt.nav.reviewListings}</Link></p></div>
      <div className="checks" style={{ marginBottom: 16 }}>
        {filters.map(([k, label]) => (<button key={k} type="button" className={`check ${filter === k ? 'on' : ''}`} onClick={() => setFilter(k)}>{label}</button>))}
      </div>
      {msg && <div className="alert alert-err" style={{ marginBottom: 12 }}>{msg}</div>}

      {shown.length === 0 ? <p className="center muted">{m.empty}</p> : (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>{m.thUser}</th><th>{m.thRole}</th><th>{m.thName}</th><th>{m.thWhere}</th><th>{m.thPhone}</th><th>{m.thCrops}</th><th>{m.thIdentity}</th><th>{m.thQuality}</th><th>{m.thActions}</th></tr></thead>
            <tbody>
              {shown.map((a) => (
                <tr key={a.uid}>
                  <td data-label={m.thUser} dir="ltr">@{a.piUsername}</td>
                  <td data-label={m.thRole}>{a.role === 'buyer' ? m.buyer : m.supplier}</td>
                  <td data-label={m.thName}>{a.displayName}{a.companyName ? <><br /><span className="muted small">{a.companyName}</span></> : null}</td>
                  <td data-label={m.thWhere}>{[a.city, a.country].filter(Boolean).join(', ')}</td>
                  <td data-label={m.thPhone} dir="ltr">{a.phone}</td>
                  <td data-label={m.thCrops} className="small">{a.crops.map((c) => nameOf(c, lang)).join(', ')}</td>
                  <td data-label={m.thIdentity}>{a.identityVerifiedAt ? <span className="pill pill-ok">✓</span> : '—'}</td>
                  <td data-label={m.thQuality}>{a.qualityVerifiedAt ? <span className="pill pill-gold" title={a.qualityRef ?? ''}>★ {a.qualityRef}</span> : '—'}</td>
                  <td data-label={m.thActions}>
                    <div className="act">
                      {a.identityVerifiedAt
                        ? <button className="btn btn-ghost-dark btn-sm" disabled={working !== null} onClick={() => act(a.uid, 'revoke_identity')}>{m.revokeId}</button>
                        : <button className="btn btn-primary btn-sm" disabled={working !== null} onClick={() => act(a.uid, 'verify_identity')}>{m.verifyId}</button>}
                      {a.role === 'supplier' && a.identityVerifiedAt && (a.qualityVerifiedAt
                        ? <button className="btn btn-ghost-dark btn-sm" disabled={working !== null} onClick={() => act(a.uid, 'revoke_quality')}>{m.revokeQ}</button>
                        : <>
                            <input className="mini-input" dir="ltr" placeholder={m.refPh} value={refs[a.uid] ?? ''} onChange={(e) => setRefs((r) => ({ ...r, [a.uid]: e.target.value }))} />
                            <button className="btn btn-gold btn-sm" disabled={working !== null} onClick={() => { const ref = (refs[a.uid] ?? '').trim(); if (ref.length < 3) { setMsg(m.refNeeded); return; } void act(a.uid, 'verify_quality', { reference: ref }); }}>{m.verifyQ}</button>
                          </>)}
                      <button className="btn btn-ghost-dark btn-sm" disabled={working !== null} onClick={() => act(a.uid, a.suspended ? 'unsuspend' : 'suspend')}>{a.suspended ? m.unsuspend : m.suspend}</button>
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
