'use client';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { t } from '../translations';
import { PRICE_PI, isPriced, MAX_TONS, orderTotalPi, SANDBOX, formatPi, usdPerTon } from '../products';
import { useLang } from '../LangProvider';
import { usePi } from '../PiProvider';
import { allProductIds, cropIds, equipmentIds, fertilizerIds, landIds, nameOf } from '../productNames';

type Section = 'crops' | 'equipment' | 'fertilizers' | 'lands';
const SECTIONS: Section[] = ['crops', 'equipment', 'fertilizers', 'lands'];

const isProduct = (k: string) => allProductIds.includes(k);
const sectionOf = (k: string): Section =>
  equipmentIds.includes(k) ? 'equipment'
  : fertilizerIds.includes(k) ? 'fertilizers'
  : landIds.includes(k) ? 'lands'
  : 'crops';

const idsBySection: Record<Section, string[]> = {
  crops: cropIds,
  equipment: equipmentIds,
  fertilizers: fertilizerIds,
  lands: landIds,
};

const SECTION_INFO: Record<Section, { labelAr: string; labelEn: string; unitAr: string; unitEn: string }> = {
  crops: { labelAr: 'المحاصيل', labelEn: 'Crops', unitAr: 'طن', unitEn: 'ton' },
  equipment: { labelAr: 'المعدات الزراعية', labelEn: 'Equipment', unitAr: 'قطعة', unitEn: 'piece' },
  fertilizers: { labelAr: 'الأسمدة', labelEn: 'Fertilizers', unitAr: 'طن', unitEn: 'ton' },
  lands: { labelAr: 'الأراضي الزراعية', labelEn: 'Agricultural Lands', unitAr: 'فدان / قطعة', unitEn: 'feddan / plot' },
};


function OrderForm() {
  const { lang } = useLang();
  const tr = t[lang];
  const { user, ready, busy, signIn, token, pay } = usePi();
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product') ?? '';
  const urlProduct = isProduct(productParam) ? productParam : '';

  const [section, setSection] = useState<Section>(() => sectionOf(urlProduct));
  const [form, setForm] = useState({ name: '', phone: '', country: '', city: '', product: urlProduct, quantity: '', notes: '' });
  const [msg, setMsg] = useState<{ kind: 'warn' | 'err' | 'ok'; text: string } | null>(null);
  const [working, setWorking] = useState(false);
  const [receipt, setReceipt] = useState<{ trackingCode: string; total: number } | null>(null);

  useEffect(() => {
    setSection(sectionOf(urlProduct));
    setForm((f) => ({ ...f, product: urlProduct }));
    setMsg(null);
  }, [urlProduct]);

  const ids = idsBySection[section];
  const isCropSection = section === 'crops';
  const priced = isCropSection && form.product !== '' && isPriced(form.product);
  const qty = Number(form.quantity);
  const qtyValid = Number.isFinite(qty) && qty > 0 && qty <= MAX_TONS;
  const total = priced && qtyValid ? orderTotalPi(form.product, qty) : null;
  const qtyLabel = section === 'lands' ? tr.lQtyLands : section === 'equipment' ? tr.lQtyPieces : tr.lQtyTons;
  const qtyHint = section === 'lands' ? tr.qAcre : section === 'equipment' ? tr.qPiece : section === 'fertilizers' ? tr.qFert : tr.qTon;

  const onSectionChange = (next: Section) => {
    if (next === section) return;
    setSection(next);
    setForm((f) => ({ ...f, product: '', quantity: '' }));
    setMsg(null);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const basicsValid = () => [form.name, form.phone, form.country, form.city, form.product].every((v) => v.trim());
  const formComplete = Boolean(basicsValid() && (isCropSection ? qtyValid : form.quantity.trim()));

  // ===== الدفع بـ Pi: ننشئ الطلب في الخادم (الإجمالي يُحسب هناك) ثم ندفع =====
  // الدفع عبر Pi معطّل حتى تفعيله من بيئة التشغيل (محفظة التطبيق غير متصلة بعد).
  // عند التعطيل: يُنشأ الطلب فقط ويُعامل كطلب عرض سعر، ولا يُستدعى createPayment إطلاقاً.
  const paymentsEnabled = process.env.NEXT_PUBLIC_PI_PAYMENTS_ENABLED === 'true';

  const submitOrder = async () => {
    if (!basicsValid()) { setMsg({ kind: 'warn', text: tr.fillAll }); return; }
    if (!qtyValid) { setMsg({ kind: 'warn', text: tr.invalidQty }); return; }
    setMsg(null);
    setWorking(true);
    try {
      const u = user ?? (await signIn());
      const accessToken = token();
      if (!u || !accessToken) { setMsg({ kind: 'err', text: tr.depNeedPi }); return; }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, name: form.name, phone: form.phone, country: form.country, city: form.city, product: form.product, quantity: qty, notes: form.notes }),
      });
      if (!res.ok) {
        // في وضع الاختبار نُظهر رمز الخطأ القادم من الخادم لتسهيل التشخيص
        const err = await res.json().catch(() => ({}));
        setMsg({ kind: 'err', text: SANDBOX && err?.error ? `${tr.orderErr} [${err.error}]` : tr.orderErr });
        return;
      }
      const { orderId, totalPi } = await res.json();

      // الدفع معطّل: نُنشئ الطلب فقط ونتوقف قبل createPayment
      if (!paymentsEnabled) {
        setMsg({ kind: 'ok', text: tr.paymentsDisabledNote });
        return;
      }

      const r = await pay({ amount: totalPi, memo: `Sudan Agro order ${String(orderId).slice(0, 8)}`, metadata: { orderId } });
      if (!r.trackingCode) { setMsg({ kind: 'err', text: tr.depFail }); return; }
      setReceipt({ trackingCode: r.trackingCode, total: totalPi });
    } catch (e) {
      const cancelled = e instanceof Error && e.message === 'cancelled';
      const detail = SANDBOX && !cancelled && e instanceof Error ? ` [${e.message}]` : '';
      setMsg({ kind: 'err', text: cancelled ? tr.depCancel : `${tr.depFail}${detail}` });
    } finally {
      setWorking(false);
    }
  };

  // ===== منتجات بلا سعر ثابت (معدات/أسمدة/أراضٍ): طلب عرض سعر (تواصل فقط، لا دفع) =====
  const requestQuote = async () => {
    if (!basicsValid() || !form.quantity.trim()) { setMsg({ kind: 'warn', text: tr.fillAll }); return; }
    setMsg(null);
    setWorking(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, phone: form.phone, country: form.country, city: form.city, section, product: form.product, quantity: form.quantity, unit: SECTION_INFO[section].unitEn, notes: form.notes }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setMsg({ kind: 'err', text: err?.error ? `${tr.quoteErr} [${err.error}]` : tr.quoteErr });
        return;
      }
      const { id } = await res.json();
      setMsg({ kind: 'ok' as any, text: `${tr.quoteOk} ${String(id).slice(0, 8)}` });
    } catch (e) {
      setMsg({ kind: 'err', text: tr.quoteErr });
    } finally {
      setWorking(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCropSection) void submitOrder(); else requestQuote();
  };

  if (receipt) {
    return (
      <div className="container narrow section">
        <div className="alert alert-ok" style={{ textAlign: 'center', padding: 24 }}>
          <h2 style={{ marginTop: 0 }}>✓ {tr.depOk}</h2>
          <p>{tr.yourCode}</p>
          <p style={{ fontSize: 'clamp(20px, 7vw, 28px)', fontWeight: 800, letterSpacing: 1, whiteSpace: 'nowrap', margin: '8px 0 16px' }} dir="ltr">{receipt.trackingCode}</p>
          <div className="cta-row">
            <Link className="btn btn-primary" href={`/track/${receipt.trackingCode}`}>{tr.trackOrder}</Link>
          </div>
        </div>
      </div>
    );
  }

  const isPiBrowser = typeof navigator !== 'undefined' && /PiBrowser/i.test(navigator.userAgent || '');
  const payLabel = working ? tr.depBusy : paymentsEnabled ? (total !== null ? tr.depBtn.replace('{amt}', formatPi(total).replace(' Pi', '')) : tr.enterQty) : tr.submitQuoteRequest;

  return (
    <div className="container narrow section">
      <div className="page-head"><h1>{tr.oTitle}</h1><p className="muted">{tr.oSub}</p></div>

      <form className="form" onSubmit={onSubmit}>
        {SANDBOX && <div className="sandbox">{tr.sandboxNote}</div>}

        <div className="field">
          <span>{tr.lSection} *</span>
          <div className="section-tabs" role="radiogroup" aria-label={tr.lSection}>
            {SECTIONS.map((s) => {
              const label = s === 'crops' ? tr.crops : tr[s];
              const active = section === s;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`section-tab ${active ? 'active' : ''}`}
                  onClick={() => onSectionChange(s)}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="row2">
          <label className="field">{tr.lName} *<input name="name" value={form.name} onChange={onChange} placeholder={tr.pName} required autoComplete="name" /></label>
          <label className="field">{tr.lPhone} *<input name="phone" type="tel" dir="ltr" value={form.phone} onChange={onChange} placeholder={tr.pPhone} required autoComplete="tel" /></label>
        </div>
        <div className="row2">
          <label className="field">{tr.lCountry} *<input name="country" value={form.country} onChange={onChange} placeholder={tr.pCountry} required autoComplete="country-name" /></label>
          <label className="field">{tr.lCity} *<input name="city" value={form.city} onChange={onChange} placeholder={tr.pCity} required /></label>
        </div>
        <div className="row2">
          <label className="field">{tr.lProduct} *
            <select name="product" value={form.product} onChange={onChange} required>
              <option value="">{tr.choose}</option>
              {ids.map((id) => (<option key={id} value={id}>{nameOf(id, lang)}</option>))}
            </select>
          </label>
          <label className="field">{qtyLabel} *
            {isCropSection
              ? <input name="quantity" type="number" inputMode="decimal" step="0.001" min="0.001" max={MAX_TONS} dir="ltr" value={form.quantity} onChange={onChange} placeholder={qtyHint} required />
              : <input name="quantity" value={form.quantity} onChange={onChange} placeholder={qtyHint} required />}
          </label>
        </div>

        {priced && (
          <div className="total-box">
            <span>{formatPi(PRICE_PI[form.product])} {tr.ton}</span>
            <span>{tr.totalLbl}: {total !== null ? formatPi(total) : '—'}</span>
            {usdPerTon(form.product) && <span className="small muted" style={{ display: 'block', width: '100%' }}>{tr.usdIndicative.replace('${usd}', String(usdPerTon(form.product)))}</span>}
          </div>
        )}
        {!isCropSection && <p className="small muted" style={{ margin: 0 }}>{tr.quoteHint}</p>}

        <label className="field">{tr.lNotes}<textarea name="notes" rows={3} value={form.notes} onChange={onChange} placeholder={tr.pNotes} /></label>

        {msg && <div className={`alert ${msg.kind === 'warn' ? 'alert-warn' : msg.kind === 'ok' ? 'alert-ok' : 'alert-err'}`}>{msg.text}</div>}

        {isCropSection ? (
          <>
            {!isPiBrowser && (
              <p className="muted small center">
                {lang === 'ar' ? 'الدخول والدفع داخل متصفح فقط' :
                lang === 'tr' ? "Sadece Pi Browser'da giriş ve ödeme" :
                lang === 'zh' ? '仅在Pi Browser中登录并支付' :
                lang === 'fr' ? 'Connexion et paiement uniquement dans Pi Browser' :
                'Sign in and pay inside Pi Browser'}
              </p>
            )}
            <button type="submit" className="btn btn-pi btn-block" disabled={working || busy || !ready || !formComplete || !isPiBrowser}>π {payLabel}</button>
{!paymentsEnabled && <p className="small muted" style={{ margin: 0 }}>{tr.paymentsDisabledNote}</p>}
            {!isPiBrowser && (
              <button type="button" className="btn btn-outline btn-block btn-sm" onClick={() => navigator.clipboard && navigator.clipboard.writeText(window.location.href)}>
                {lang === 'ar' ? 'انسخ الرابط' : 'Copy link'}
              </button>
            )}
            <p className="small muted" style={{ margin: 0 }}>{user ? `π @${user.username}` : tr.depNeedPi}</p>
            <p className="small muted" style={{ margin: 0 }}>{tr.depDesc}</p>
          </>
        ) : (
          <button type="submit" className="btn btn-wa btn-block" disabled={working || !formComplete}>{working ? tr.depBusy : tr.quoteBtn}</button>
        )}
      </form>
    </div>
  );
}

export default function OrderPage() {
  return (<Suspense><OrderForm /></Suspense>);
}
