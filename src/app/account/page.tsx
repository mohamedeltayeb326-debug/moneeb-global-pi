'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePi } from '../PiProvider';
import { useAccount } from '../AccountProvider';
import { useLang } from '../LangProvider';
import { useMt } from '../market-i18n';
import { t } from '../translations';
import { SANDBOX } from '../products';
import { cropIds, nameOf } from '../productNames';

const BUYER_TYPES = ['importer', 'distributor', 'processor', 'retailer'] as const;
const SUPPLIER_TYPES = ['farmer', 'cooperative', 'trader', 'exporter'] as const;
type Role = 'buyer' | 'supplier';
const empty = { displayName: '', companyName: '', country: '', city: '', phone: '', email: '', businessType: '', regions: '', about: '' };

export default function AccountPage() {
  const { lang } = useLang();
  const mt = useMt();
  const a = mt.acc;
  const { user, ready, busy, signIn, token } = usePi();
  const { account, loading, loaded, refresh } = useAccount();

  const [role, setRole] = useState<Role>('buyer');
  const [f, setF] = useState(empty);
  const [crops, setCrops] = useState<string[]>([]);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err' | 'warn'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!account) return;
    setRole(account.role);
    setF({ displayName: account.displayName, companyName: account.companyName ?? '', country: account.country, city: account.city ?? '', phone: account.phone, email: account.email ?? '', businessType: account.businessType ?? '', regions: account.regions ?? '', about: account.about ?? '' });
    setCrops(account.crops);
  }, [account]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [e.target.name]: e.target.value }));
  const toggleCrop = (id: string) => setCrops((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const pickRole = (r: Role) => { if (account) return; setRole(r); setF((s) => ({ ...s, businessType: '' })); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (f.displayName.trim().length < 2 || !f.country.trim() || !f.phone.trim() || !f.businessType) { setMsg({ kind: 'warn', text: a.required }); return; }
    if (role === 'supplier' && crops.length === 0) { setMsg({ kind: 'warn', text: a.cropsRequired }); return; }
    const tk = token();
    if (!tk) return;
    setSaving(true);
    try {
      const r = await fetch('/api/account', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` }, body: JSON.stringify({ role, ...f, crops }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setMsg({ kind: 'err', text: SANDBOX && j?.error ? `${a.errorSave} [${j.error}]` : a.errorSave }); return; }
      await refresh();
      setMsg({ kind: 'ok', text: j.identityReset ? a.savedReset : a.saved });
    } catch {
      setMsg({ kind: 'err', text: a.errorSave });
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="container narrow section center">
        <h1 style={{ color: 'var(--g800)' }}>{a.title}</h1>
        <p className="muted">{a.signinPrompt}</p>
        <p className="muted small">
          {typeof navigator !== 'undefined' && !/PiBrowser/i.test(navigator.userAgent || '') ? 'Sign in and pay inside Pi Browser' :
          lang === 'ar' ? 'الدخول والدفع داخل المتصفح' :
          lang === 'tr' ? "Sadece Pi Browser'da giriş ve ödeme" :
          lang === 'zh' ? '仅在Pi Browser中登录并支付' :
          lang === 'fr' ? 'Connexion et paiement uniquement dans Pi Browser' : ''}
        </p>
        <button className="btn btn-pi" onClick={() => void signIn()} disabled={typeof navigator === 'undefined' || !/PiBrowser/i.test(navigator.userAgent || '')}>π {a.signinBtn}</button>
        {typeof navigator !== 'undefined' && !/PiBrowser/i.test(navigator.userAgent || '') && (
          <button className="btn btn-outline btn-sm" onClick={() => navigator.clipboard && navigator.clipboard.writeText(window.location.href)}>
            {lang === 'ar' ? 'انسخ الرابط' : 'Copy link'}
          </button>
        )}
      </div>
    );
  }
  if (loading || !loaded) return <div className="container section center muted">{a.loading}</div>;

  const types = role === 'buyer' ? BUYER_TYPES : SUPPLIER_TYPES;
  return (
    <div className="container narrow section">
      <div className="page-head"><h1>{a.title}</h1><p className="muted small">{a.signedAs} @{user.username}</p></div>

      {account && (
        <div className="panel panel-g" style={{ textAlign: 'start' }}>
          <h3 style={{ marginTop: 0 }}>{a.statusTitle}</h3>
          <p>
            <span className="pill">{a.badgeRegistered}</span>{' '}
            {account.identityVerified && <span className="pill pill-ok">✓ {a.badgeIdentity}</span>}{' '}
            {account.qualityVerified && <span className="pill pill-gold">★ {a.badgeQuality}{account.qualityRef ? ` — ${a.qualityRef}: ${account.qualityRef}` : ''}</span>}{' '}
            {account.suspended && <span className="pill pill-bad">{a.badgeSuspended}</span>}
          </p>
          {account.suspended
            ? <p className="small" style={{ margin: 0 }}>{a.suspendedNote}</p>
            : !account.identityVerified && <p className="small" style={{ margin: 0 }}>{a.pendingNote}</p>}
          <p className="muted small" style={{ marginBottom: 0 }}>{a.verifyNote}</p>
          {account.role === 'supplier' && <p style={{ marginBottom: 0 }}><Link href="/listings" className="btn btn-primary btn-sm">{t[lang].myListings}</Link></p>}
        </div>
      )}

      <form className="form" onSubmit={submit} style={{ marginTop: 20 }}>
        <h3 style={{ margin: 0 }}>{account ? a.editTitle : a.chooseRole}</h3>
        <div className="role-grid">
          <button type="button" className={`role-card ${role === 'buyer' ? 'on' : ''}`} onClick={() => pickRole('buyer')} disabled={Boolean(account) && role !== 'buyer'}>
            <strong>{a.roleBuyer}</strong><br /><span className="muted small">{a.roleBuyerDesc}</span>
          </button>
          <button type="button" className={`role-card ${role === 'supplier' ? 'on' : ''}`} onClick={() => pickRole('supplier')} disabled={Boolean(account) && role !== 'supplier'}>
            <strong>{a.roleSupplier}</strong><br /><span className="muted small">{a.roleSupplierDesc}</span>
          </button>
        </div>
        {account && <p className="muted small" style={{ margin: 0 }}>{a.roleLocked}</p>}

        <div className="row2">
          <label className="field">{a.fName} *<input name="displayName" value={f.displayName} onChange={onChange} placeholder={a.pName} required autoComplete="name" /></label>
          <label className="field">{a.fCompany}<input name="companyName" value={f.companyName} onChange={onChange} placeholder={a.pCompany} autoComplete="organization" /></label>
        </div>
        <div className="row2">
          <label className="field">{a.fCountry} *<input name="country" value={f.country} onChange={onChange} placeholder={a.pCountry} required autoComplete="country-name" /></label>
          <label className="field">{a.fCity}<input name="city" value={f.city} onChange={onChange} placeholder={a.pCity} /></label>
        </div>
        <div className="row2">
          <label className="field">{a.fPhone} *<input name="phone" type="tel" dir="ltr" value={f.phone} onChange={onChange} placeholder={a.pPhone} required autoComplete="tel" /></label>
          <label className="field">{a.fEmail}<input name="email" type="email" dir="ltr" value={f.email} onChange={onChange} placeholder={a.pEmail} autoComplete="email" /></label>
        </div>
        <label className="field">{a.fType} *
          <select name="businessType" value={f.businessType} onChange={onChange} required>
            <option value="">{a.selectType}</option>
            {types.map((k) => (<option key={k} value={k}>{a.types[k]}</option>))}
          </select>
        </label>

        <div className="field">{a.fCrops}{role === 'supplier' ? ' *' : ''}
          <div className="checks">
            {cropIds.map((id) => (
              <button type="button" key={id} className={`check ${crops.includes(id) ? 'on' : ''}`} aria-pressed={crops.includes(id)} onClick={() => toggleCrop(id)}>{nameOf(id, lang)}</button>
            ))}
          </div>
        </div>

        {role === 'supplier' && <label className="field">{a.fRegions}<input name="regions" value={f.regions} onChange={onChange} placeholder={a.pRegions} /></label>}
        <label className="field">{a.fAbout}<textarea name="about" rows={3} value={f.about} onChange={onChange} placeholder={a.pAbout} /></label>

        {msg && <div className={`alert ${msg.kind === 'ok' ? 'alert-ok' : msg.kind === 'warn' ? 'alert-warn' : 'alert-err'}`}>{msg.text}</div>}
        <button type="submit" className="btn btn-primary btn-block" disabled={saving}>{account ? a.save : a.create}</button>
      </form>
    </div>
  );
}
