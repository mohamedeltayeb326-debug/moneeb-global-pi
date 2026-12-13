'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PI_DEPOSIT, WHATSAPP_NUMBER } from '../products';
import { t, type Dict, type Lang } from '../translations';
import { catalog } from '../catalog';
import { useLang } from '../LangProvider';
import { usePi } from '../PiProvider';

const cropKeys: Record<string, keyof Dict> = {
  'white-sesame': 'white', 'red-sesame': 'red', 'gum-arabic': 'gum', peanuts: 'peanuts',
  hibiscus: 'hibiscus', baobab: 'baobab', adasia: 'adasia', senna: 'senna', 'dried-lemon': 'driedLemon',
};
const equipmentIds = ['tractor', 'harvester', 'pump'];
const fertilizerIds = ['urea', 'npk', 'dap'];
const landIds = ['buy-land', 'rent-land', 'sell-land', 'agri-investment'];
const cropIds = Object.keys(cropKeys);
const allIds = [...cropIds, ...equipmentIds, ...fertilizerIds, ...landIds];

const isProduct = (k: string) => allIds.includes(k);
const idsForSection = (k: string) =>
  equipmentIds.includes(k) ? equipmentIds : fertilizerIds.includes(k) ? fertilizerIds : landIds.includes(k) ? landIds : cropIds;

function nameOf(id: string, lang: Lang): string {
  if (cropKeys[id]) return t[lang][cropKeys[id]];
  for (const s of ['equipment', 'fertilizers', 'lands'] as const) {
    const item = catalog[lang][s].items[id];
    if (item) return item.name;
  }
  return id;
}

function OrderForm() {
  const { lang } = useLang();
  const tr = t[lang];
  const { user, ready, busy, signIn, pay } = usePi();
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product') ?? '';
  const urlProduct = isProduct(productParam) ? productParam : '';

  const [form, setForm] = useState({ name: '', phone: '', country: '', city: '', product: urlProduct, quantity: '', notes: '' });
  const [msg, setMsg] = useState<{ kind: 'warn' | 'err'; text: string } | null>(null);
  const [paying, setPaying] = useState(false);
  const [receipt, setReceipt] = useState<{ paymentId: string; txid: string; username: string } | null>(null);

  // مزامنة المنتج عند تغيّر الرابط دون إعادة تحميل الصفحة
  useEffect(() => { setForm((f) => ({ ...f, product: urlProduct })); }, [urlProduct]);

  const ids = idsForSection(urlProduct);
  const qtyHint = landIds.includes(form.product) ? tr.qAcre : equipmentIds.includes(form.product) ? tr.qPiece : fertilizerIds.includes(form.product) ? tr.qFert : tr.qTon;
  const amt = String(PI_DEPOSIT);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const valid = () => [form.name, form.phone, form.country, form.city, form.product, form.quantity].every((v) => v.trim());

  // رسالة واتساب موجهة لصاحب المتجر: عناوين عربية + اسم المنتج بالعربية والإنجليزية
  const buildMessage = (extra = '') =>
    `طلب جديد من Sudan Agro / New order\n\nالاسم: ${form.name}\nالهاتف / واتساب: ${form.phone}\nالدولة: ${form.country}\nالمدينة: ${form.city}\n` +
    `المنتج: ${nameOf(form.product, 'ar')} / ${nameOf(form.product, 'en')}\nالكمية: ${form.quantity}\nملاحظات: ${form.notes}${extra}`;

  const waUrl = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid()) { setMsg({ kind: 'warn', text: tr.fillAll }); return; }
    setMsg(null);
    window.open(waUrl(buildMessage()), '_blank', 'noopener');
  };

  const reserveWithPi = async () => {
    if (!valid()) { setMsg({ kind: 'warn', text: tr.fillAll }); return; }
    setMsg(null);
    setPaying(true);
    try {
      const u = user ?? (await signIn());
      if (!u) { setMsg({ kind: 'err', text: tr.depNeedPi }); return; }
      const r = await pay({
        amount: PI_DEPOSIT,
        memo: `Reservation deposit: ${nameOf(form.product, 'en')}`.slice(0, 120),
        metadata: { kind: 'reservation_deposit', product: form.product },
      });
      setReceipt({ ...r, username: u.username });
    } catch (e) {
      const cancelled = e instanceof Error && e.message === 'cancelled';
      setMsg({ kind: 'err', text: cancelled ? tr.depCancel : tr.depFail });
    } finally {
      setPaying(false);
    }
  };

  const receiptUrl = receipt
    ? waUrl(buildMessage(`\n\nPi deposit: ${PI_DEPOSIT} Pi\nPayment ID: ${receipt.paymentId}\nTXID: ${receipt.txid}\nPi user: @${receipt.username}`))
    : '#';

  return (
    <div className="container narrow section">
      <div className="page-head"><h1>{tr.oTitle}</h1><p className="muted">{tr.oSub}</p></div>

      <form className="form" onSubmit={sendWhatsApp}>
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
          <label className="field">{tr.lQty} *<input name="quantity" value={form.quantity} onChange={onChange} placeholder={qtyHint} required /></label>
        </div>
        <label className="field">{tr.lNotes}<textarea name="notes" rows={3} value={form.notes} onChange={onChange} placeholder={tr.pNotes} /></label>

        {msg && <div className={`alert ${msg.kind === 'warn' ? 'alert-warn' : 'alert-err'}`}>{msg.text}</div>}

        <button type="submit" className="btn btn-wa btn-block">{tr.sendWa}</button>

        <div className="pi-box">
          <h3>π {tr.depTitle}</h3>
          <p className="small muted">{tr.depDesc.replace('{amt}', amt)}</p>
          {receipt ? (
            <div className="alert alert-ok">
              <strong>{tr.depOk}</strong>
              <p className="small" dir="ltr" style={{ margin: '6px 0' }}>Payment ID: {receipt.paymentId}<br />TXID: {receipt.txid}</p>
              <a className="btn btn-wa btn-sm" href={receiptUrl} target="_blank" rel="noopener noreferrer">{tr.depOkSend}</a>
            </div>
          ) : (
            <>
              <button type="button" className="btn btn-pi btn-block" onClick={reserveWithPi} disabled={paying || busy || !ready}>
                {paying ? tr.depBusy : user ? tr.depBtn.replace('{amt}', amt) : `π ${tr.signIn}`}
              </button>
              {!user && <p className="small muted" style={{ marginTop: 8 }}>{tr.depNeedPi}</p>}
            </>
          )}
        </div>
      </form>
    </div>
  );
}

export default function OrderPage() {
  return (<Suspense><OrderForm /></Suspense>);
}
