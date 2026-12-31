'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePi } from '../PiProvider';
import { useAccount } from '../AccountProvider';
import { useLang } from '../LangProvider';
import { useMt } from '../market-i18n';
import { BAG_SIZES, QUALITIES, REGIONS, packagingForSize } from '../marketData';
import { SANDBOX } from '../products';
import { cropIds, nameOf } from '../productNames';

type Listing = {
  id: string; crop: string; title: string | null; region: string; location: string | null; quantity: number; unit: 'ton' | 'kg'; minOrder: number | null;
  qualitySpecs: string | null; moisturePurity: string | null; packaging: string | null; indicativePricePi: number | null; description: string | null;
  availability: 'available' | 'limited' | 'sold_out'; status: 'pending' | 'approved' | 'rejected' | 'paused'; rejectReason: string | null;
};
const blank = { crop: 'white-sesame', title: '', region: '', location: '', quantity: '', unit: 'ton', minOrder: '', indicativePricePi: '', qualitySpecs: '', moisture: '', purity: '', moisturePurity: '', packagingSize: '', description: '', availability: 'available' };

export default function ListingsPage() {
  const { lang } = useLang();
  const m = useMt();
  const t = m.ls;
  const { user, ready, busy, signIn, token } = usePi();
  const { account, loaded } = useAccount();
  const [list, setList] = useState<Listing[]>([]);
  const [f, setF] = useState(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err' | 'warn'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const call = useCallback(async (path: string, body?: unknown) => {
    const tk = token();
    if (!tk) throw new Error('no_token');
    const r = await fetch(path, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${tk}`, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });
    return { ok: r.ok, j: await r.json().catch(() => ({})) };
  }, [token]);

  const load = useCallback(async () => {
    try { const r = await call('/api/listings'); if (r.ok) setList((r.j.listings as Listing[]) ?? []); } catch { /* ignore */ }
  }, [call]);

  useEffect(() => {
    if (account?.role === 'supplier') void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account?.role]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [e.target.name]: e.target.value }));
  const startNew = () => { setEditing(null); setF(blank); setMsg(null); setOpen(true); };
  const startEdit = (l: Listing) => {
    setEditing(l.id); setMsg(null); setOpen(true);
    const size = l.packaging?.match(/^أكياس\s*(\d+)\s*كجم$/)?.[1];
    const mp = l.moisturePurity ?? '';
    const match = mp.match(/^\s*(\d+(?:\.\d+)?)\s*%\s*[·•]\s*(\d+(?:\.\d+)?)\s*%\s*$/);
    setF({ crop: l.crop, title: l.title ?? '', region: l.region, location: l.location ?? '', quantity: String(l.quantity), unit: l.unit, minOrder: l.minOrder == null ? '' : String(l.minOrder), indicativePricePi: l.indicativePricePi == null ? '' : String(l.indicativePricePi), qualitySpecs: l.qualitySpecs ?? '', moisture: match ? match[1] : '', purity: match ? match[2] : '', moisturePurity: mp, packagingSize: size ?? '', description: l.description ?? '', availability: l.availability });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (f.region.trim().length < 2 || !f.quantity) { setMsg({ kind: 'warn', text: t.required }); return; }
    setSaving(true);
    try {
      const moisturePurity = (f.moisture.trim() || f.purity.trim()) ? `${f.moisture.trim() || '?'}% · ${f.purity.trim() || '?'}%` : '';
      const payload = { ...f, moisturePurity, packaging: f.packagingSize ? packagingForSize(Number(f.packagingSize)) : '' };
      const r = editing ? await call(`/api/listings/${editing}`, { action: 'update', listing: payload }) : await call('/api/listings', payload);
      if (!r.ok) { setMsg({ kind: 'err', text: SANDBOX && r.j?.error ? `${t.errSave} [${r.j.error}]` : t.errSave }); return; }
      setOpen(false); setEditing(null); setF(blank);
      setMsg({ kind: 'ok', text: t.saved });
      await load();
    } catch {
      setMsg({ kind: 'err', text: t.errSave });
    } finally {
      setSaving(false);
    }
  };

  const act = async (id: string, body: Record<string, unknown>) => { try { await call(`/api/listings/${id}`, body); await load(); } catch { /* ignore */ } };

  if (!user) {
    return (
      <div className="container narrow section center">
        <h1 style={{ color: 'var(--g800)' }}>{t.title}</h1>
        <p className="muted">{t.signinPrompt}</p>
        <button className="btn btn-pi" onClick={() => void signIn()} disabled={!ready || busy}>π Pi</button>
      </div>
    );
  }
  if (!loaded) return <div className="container section center muted">{t.loading}</div>;
  if (!account || account.role !== 'supplier' || account.suspended) {
    return (
      <div className="container narrow section center">
        <h1 style={{ color: 'var(--g800)' }}>{t.title}</h1>
        <p>{!account ? t.noAccount : account.suspended ? t.suspended : t.notSupplier}</p>
        <Link href="/account" className="btn btn-primary">{t.goAccount}</Link>
      </div>
    );
  }

  return (
    <div className="container narrow section">
      <div className="page-head"><h1>{t.title}</h1><p className="muted">{t.sub}</p></div>
      {!account.identityVerified && <div className="alert alert-warn" style={{ marginBottom: 16 }}>{t.notVerifiedNote}</div>}
      {msg && <div className={`alert ${msg.kind === 'ok' ? 'alert-ok' : msg.kind === 'warn' ? 'alert-warn' : 'alert-err'}`} style={{ marginBottom: 16 }}>{msg.text}</div>}

      {!open && <p><button className="btn btn-primary" onClick={startNew}>+ {t.add}</button></p>}

      {open && (
        <form className="form" onSubmit={submit}>
          <div className="row2">
            <label className="field">{t.crop} *
              <select name="crop" value={f.crop} onChange={onChange}>{cropIds.map((id) => (<option key={id} value={id}>{nameOf(id, lang)}</option>))}</select>
            </label>
            <label className="field">{t.titleF}<input name="title" value={f.title} onChange={onChange} maxLength={100} /></label>
          </div>
          <div className="row2">
            <label className="field">{t.region} *
              <select name="region" value={f.region} onChange={onChange} required>
                <option value="">{t.pRegion}</option>
                {REGIONS.map((r) => (<option key={r} value={r}>{r}</option>))}
              </select>
            </label>
            <label className="field">{t.location}<input name="location" value={f.location} onChange={onChange} placeholder={t.pLocation} /></label>
          </div>
          <div className="row2">
            <label className="field">{t.quantity} *<input name="quantity" type="number" step="0.001" min="0.001" dir="ltr" value={f.quantity} onChange={onChange} required /></label>
            <label className="field">{t.unit}
              <select name="unit" value={f.unit} onChange={onChange}><option value="ton">{m.mk.ton}</option><option value="kg">{m.mk.kg}</option></select>
            </label>
          </div>
          <div className="row2">
            <label className="field">{t.minOrder}<input name="minOrder" type="number" step="0.001" min="0.001" dir="ltr" value={f.minOrder} onChange={onChange} /></label>
            <label className="field">{t.price}<input name="indicativePricePi" type="number" step="0.0000001" min="0" dir="ltr" value={f.indicativePricePi} onChange={onChange} /></label>
          </div>
          <label className="field">{t.quality}
            <select name="qualitySpecs" value={f.qualitySpecs ?? ''} onChange={onChange}>
              <option value="">{t.pQuality}</option>
              {QUALITIES.map((q) => (<option key={q} value={q}>{q}</option>))}
            </select>
          </label>
          <div className="row2">
            <label className="field">{t.moisture}<input name="moisture" type="number" step="0.1" min="0" max="100" dir="ltr" value={f.moisture} onChange={onChange} placeholder="6" /></label>
            <label className="field">{t.purity}<input name="purity" type="number" step="0.1" min="0" max="100" dir="ltr" value={f.purity} onChange={onChange} placeholder="98" /></label>
          </div>
          <div className="row2">
            <label className="field">{t.packaging}
              <select name="packagingSize" value={f.packagingSize ?? ''} onChange={onChange}>
                <option value="">{t.pPack}</option>
                {BAG_SIZES.map((n) => (<option key={n} value={String(n)}>{packagingForSize(n)}</option>))}
              </select>
            </label>
          </div>
          <label className="field">{t.availability}
            <select name="availability" value={f.availability} onChange={onChange}>
              {(['available', 'limited', 'sold_out'] as const).map((k) => (<option key={k} value={k}>{m.mk.avail[k]}</option>))}
            </select>
          </label>
          <label className="field">{t.desc}<textarea name="description" rows={3} value={f.description} onChange={onChange} placeholder={t.pDesc} /></label>
          <div className="cta-row" style={{ justifyContent: 'flex-start' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>{editing ? t.saveEdit : t.submit}</button>
            <button type="button" className="btn btn-ghost-dark" onClick={() => { setOpen(false); setEditing(null); }}>{t.cancel}</button>
          </div>
        </form>
      )}

      <h2 style={{ marginTop: 28 }}>{t.yours}</h2>
      {list.length === 0 && <p className="muted">{t.none}</p>}
      {list.map((l) => (
        <div key={l.id} className="panel panel-g" style={{ textAlign: 'start' }}>
          <p style={{ margin: 0 }}>
            <b>{l.title || nameOf(l.crop, lang)}</b>{' '}
            <span className={`pill ${l.status === 'approved' ? 'pill-ok' : l.status === 'rejected' ? 'pill-bad' : 'pill-gold'}`}>{t.status[l.status]}</span>
          </p>
          <p className="small muted" style={{ margin: '4px 0' }}>{l.region} · {l.quantity} {l.unit === 'kg' ? m.mk.kg : m.mk.ton}</p>
          {l.status === 'rejected' && l.rejectReason && <p className="small" style={{ margin: '4px 0' }}><b>{t.reason}:</b> {l.rejectReason}</p>}
          <div className="act" style={{ marginTop: 8 }}>
            <button className="btn btn-ghost-dark btn-sm" onClick={() => startEdit(l)}>{t.edit}</button>
            {l.status === 'approved' && <button className="btn btn-ghost-dark btn-sm" onClick={() => act(l.id, { action: 'pause' })}>{t.pause}</button>}
            {l.status === 'paused' && <button className="btn btn-primary btn-sm" onClick={() => act(l.id, { action: 'resume' })}>{t.resume}</button>}
            <select className="mini-input" style={{ width: 'auto' }} value={l.availability} onChange={(e) => act(l.id, { action: 'availability', availability: e.target.value })} aria-label={t.availability}>
              {(['available', 'limited', 'sold_out'] as const).map((k) => (<option key={k} value={k}>{m.mk.avail[k]}</option>))}
            </select>
            <button className="btn btn-ghost-dark btn-sm" onClick={() => { if (window.confirm(t.confirmDelete)) void act(l.id, { action: 'delete' }); }}>{t.del}</button>
          </div>
        </div>
      ))}
    </div>
  );
}
