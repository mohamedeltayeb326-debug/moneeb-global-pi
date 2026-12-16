'use client';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { MAX_TONS, PRICE_PI, SANDBOX, WHATSAPP_NUMBER, formatPi, isPriced, orderTotalPi } from '../products';
import { t } from '../translations';
import { useLang } from '../LangProvider';
import { usePi } from '../PiProvider';
import { allProductIds, cropIds, equipmentIds, fertilizerIds, landIds, nameOf } from '../productNames';

const isProduct = (k: string) => allProductIds.includes(k);
const idsForSection = (k: string) =>
  equipmentIds.includes(k) ? equipmentIds : fertilizerIds.includes(k) ? fertilizerIds : landIds.includes(k) ? landIds : cropIds;

const waUrl = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

function OrderForm() {
  const { lang } = useLang();
  const tr = t[lang];
  const { user, ready, busy, signIn, token, pay } = usePi();
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product') ?? '';
  const urlProduct = isProduct(productParam) ? productParam : '';

  const [form, setForm] = useState({ name: '', phone: '', country: '', city: '', product: urlProduct, quantity: '', notes: '' });
  const [msg, setMsg] = useState<{ kind: 'warn' | 'err'; text: string } | null>(null);
  const [working, setWorking] = useState(false);
  const [receipt, setReceipt] = useState<{ trackingCode: string; total: number } | null>(null);

  useEffect(() => { setForm((f) => ({ ...f, product: urlProduct })); }, [urlProduct]);

  const ids = idsForSection(urlProduct);
  const priced = form.product !== '' && isPriced(form.product);
  const qty = Number(form.quantity);
  const qtyValid = Number.isFinite(qty) && qty > 0 && qty <= MAX_TONS;
  const total = priced && qtyValid ? orderTotalPi(form.product, qty) : null;
  const qtyHint = landIds.includes(form.product) ? tr.qAcre : equipmentIds.includes(form.product) ? tr.qPiece : fertilizerIds.includes(form.product) ? tr.qFert : tr.qTon;

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const basicsValid = () => [form.name, form.phone, form.country, form.city, form.product].every((v) => v.trim());

  // ===== الدفع بـ Pi: ننشئ الطلب في الخادم (الإجمالي يُحسب هناك) ثم ندفع =====
  const payWithPi = async () => {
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
      if (!res.ok) { setMsg({ kind: 'err', text: tr.orderErr }); return; }
      const { orderId, totalPi } = await res.json();

      const r = await pay({ amount: totalPi, memo: `Sudan Agro order ${String(orderId).slice(0, 8)}`, metadata: { orderId } });
      if (!r.trackingCode) { setMsg({ kind: 'err', text: tr.depFail }); return; }
      setReceipt({ trackingCode: r.trackingCode, total: totalPi });
    } catch (e) {
      const cancelled = e instanceof Error && e.message === 'cancelled';
      setMsg({ kind: 'err', text: cancelled ? tr.depCancel : tr.depFail });
    } finally {
      setWorking(false);
    }
  };

  // ===== منتجات بلا سعر ثابت (معدات/أسمدة/أراضٍ): طلب عرض سعر عبر واتساب (تواصل فقط، لا دفع) =====
  const requestQuote = () => {
    if (!basicsValid() || !form.quantity.trim()) { setMsg({ kind: 'warn', text: tr.fillAll }); return; }
    setMsg(null);
    const text =
      `طلب عرض سعر من Sudan Agro / Quote request\n\nالاسم: ${form.name}\nالهاتف / واتساب: ${form.phone}\nالدولة: ${form.country}\nالمدينة: ${form.city}\n` +
      `المنتج: ${nameOf(form.product, 'ar')} / ${nameOf(form.product, 'en')}\nالكمية: ${form.quantity}\nملاحظات: ${form.notes}\nالدفع: Pi`;
    window.open(waUrl(text), '_blank', 'noopener');
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (priced) void payWithPi(); else requestQuote();
  };

  if (receipt) {
    const confirmText = `تأكيد دفع Pi / Pi payment confirmed\nرمز التتبع: ${receipt.trackingCode}\nالمنتج: ${nameOf(form.product, 'ar')} / ${nameOf(form.product, 'en')}\nالكمية: ${form.quantity}\nالإجمالي: ${formatPi(receipt.total)}`;
    return (
      <div className="container narrow section">
        <div className="alert alert-ok" style={{ textAlign: 'center', padding: 24 }}>
          <h2 style={{ marginTop: 0 }}>✓ {tr.depOk}</h2>
          <p>{tr.yourCode}</p>
          <p style={{ fontSize: 28, fontWeight: 800, letterSpacing: 1 }} dir="ltr">{receipt.trackingCode}</p>
          <div className="cta-row">
            <Link className="btn btn-primary" href={`/track/${receipt.trackingCode}`}>{tr.trackOrder}</Link>
            <a className="btn btn-wa" href={waUrl(confirmText)} target="_blank" rel="noopener noreferrer">{tr.depOkSend}</a>
          </div>
        </div>
      </div>
    );
  }

  const payLabel = working ? tr.depBusy : tr.depBtn.replace('{amt}', total !== null ? formatPi(total).replace(' Pi', '') : '…');

  return (
    <div className="container narrow section">
      <div className="page-head"><h1>{tr.oTitle}</h1><p className="muted">{tr.oSub}</p></div>

      <form className="form" onSubmit={onSubmit}>
        {SANDBOX && <div className="sandbox">{tr.sandboxNote}</div>}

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
          <label className="field">{priced ? tr.lQtyTons : tr.lQty} *
            {priced
              ? <input name="quantity" type="number" inputMode="decimal" step="0.001" min="0.001" max={MAX_TONS} dir="ltr" value={form.quantity} onChange={onChange} placeholder={qtyHint} required />
              : <input name="quantity" value={form.quantity} onChange={onChange} placeholder={qtyHint} required />}
          </label>
        </div>

        {priced && (
          <div className="total-box">
            <span>{formatPi(PRICE_PI[form.product])} {tr.ton}</span>
            <span>{tr.totalLbl}: {total !== null ? formatPi(total) : '—'}</span>
          </div>
        )}
        {form.product && !priced && <p className="small muted" style={{ margin: 0 }}>{tr.quoteHint}</p>}

        <label className="field">{tr.lNotes}<textarea name="notes" rows={3} value={form.notes} onChange={onChange} placeholder={tr.pNotes} /></label>

        {msg && <div className={`alert ${msg.kind === 'warn' ? 'alert-warn' : 'alert-err'}`}>{msg.text}</div>}

        {priced ? (
          <>
            <button type="submit" className="btn btn-pi btn-block" disabled={working || busy || !ready}>π {payLabel}</button>
            <p className="small muted" style={{ margin: 0 }}>{user ? `π @${user.username}` : tr.depNeedPi}</p>
            <p className="small muted" style={{ margin: 0 }}>{tr.depDesc}</p>
          </>
        ) : (
          <button type="submit" className="btn btn-wa btn-block">{tr.quoteBtn}</button>
        )}
      </form>
    </div>
  );
}

export default function OrderPage() {
  return (<Suspense><OrderForm /></Suspense>);
}
