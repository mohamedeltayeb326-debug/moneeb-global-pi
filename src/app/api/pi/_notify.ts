import { nameOf } from '../../productNames';

// إشعار صاحب المتجر بطلب جديد مدفوع. يعمل بأي من الطريقتين (أو كلتيهما) إن ضُبطت متغيراتها:
//  - Telegram:  TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
//  - Webhook:   NOTIFY_WEBHOOK_URL (لربطه بـ Make / Zapier / n8n)
// الإشعار "بأفضل جهد": أي فشل فيه لا يؤثر على الدفع ولا على الاستجابة.
async function post(url: string, body: unknown) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 4000);
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
    if (!r.ok) console.warn('notify failed with status', r.status);
  } catch (e) {
    console.warn('notify error:', e instanceof Error ? e.message : e);
  } finally {
    clearTimeout(timer);
  }
}

export async function notifyPaidOrder(order: Record<string, unknown>) {
  const s = (k: string) => (order[k] == null ? '' : String(order[k]));
  const text = [
    '✅ طلب جديد مدفوع بـ Pi',
    `رمز التتبع: ${s('tracking_code')}`,
    `المنتج: ${nameOf(s('product'), 'ar')} × ${s('quantity')} ${s('unit') === 'ton' ? 'طن' : s('unit')}`,
    `الإجمالي: ${s('total_pi')} Pi`,
    `المشتري: ${s('buyer_name')} — ${s('buyer_phone')}`,
    `${s('city')}، ${s('country')}`,
    s('pi_username') ? `حساب Pi: @${s('pi_username')}` : '',
    s('notes') ? `ملاحظات: ${s('notes')}` : '',
    `الدفعة: ${s('payment_id')}`,
  ].filter(Boolean).join('\n');

  const jobs: Promise<void>[] = [];
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    const base = process.env.TELEGRAM_API_BASE_URL || 'https://api.telegram.org';
    jobs.push(post(`${base}/bot${token}/sendMessage`, { chat_id: chat, text }));
  }
  const hook = process.env.NOTIFY_WEBHOOK_URL;
  if (hook) {
    jobs.push(post(hook, {
      event: 'order_paid', text,
      order: { trackingCode: order.tracking_code, product: order.product, quantity: order.quantity, totalPi: order.total_pi, name: order.buyer_name, phone: order.buyer_phone, country: order.country, city: order.city },
    }));
  }
  await Promise.all(jobs);
}

// إشعار بطلب عرض سعر جديد (منتجات بلا سعر ثابت). "بأفضل جهد": أي فشل لا يؤثر على الرد ولا على الإنشاء.
export async function notifyNewQuote(quote: Record<string, unknown>) {
  const s = (k: string) => (quote[k] == null ? '' : String(quote[k]));
  const text = [
    '💬 طلب عرض سعر جديد',
    `المرجع: ${s('id')}`,
    `القسم: ${s('section')}`,
    `المنتج: ${s('product')}`,
    `الكمية: ${s('quantity')} ${s('unit')}`,
    `الاسم: ${s('buyer_name')}`,
    `الهاتف: ${s('buyer_phone')}`,
    `${s('city')}، ${s('country')}`,
    s('notes') ? `ملاحظات: ${s('notes')}` : '',
  ].filter(Boolean).join('\n');

  const jobs: Promise<void>[] = [];
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    const base = process.env.TELEGRAM_API_BASE_URL || 'https://api.telegram.org';
    jobs.push(post(`${base}/bot${token}/sendMessage`, { chat_id: chat, text }));
  }
  const hook = process.env.NOTIFY_WEBHOOK_URL;
  if (hook) {
    jobs.push(post(hook, {
      event: 'quote_requested', text,
      quote: { id: quote.id, section: quote.section, product: quote.product, quantity: quote.quantity, unit: quote.unit, name: quote.buyer_name, phone: quote.buyer_phone, country: quote.country, city: quote.city, notes: quote.notes },
    }));
  }
  await Promise.all(jobs);
}

// إشعار بطلب شراء جديد في اللوحة العامة. "بأفضل جهد": أي فشل لا يؤثر على الرد ولا على الإنشاء.
// لا يُ includ اسم/Hاتف المشتري (مخفيان عن اللوحة العامة).
export async function notifyNewBuyRequest(buyRequest: Record<string, unknown>) {
  const s = (k: string) => (buyRequest[k] == null ? '' : String(buyRequest[k]));
  const text = [
    '🛒 طلب شراء جديد',
    `المرجع: ${s('id')}`,
    `المنتج: ${s('product')}`,
    `الكمية: ${s('quantity')} ${s('unit')}`,
    `الدولة: ${s('country')}`,
    `مدة التسليم: ${s('delivery_duration')}`,
    s('specs') ? `المواصفات: ${s('specs')}` : '',
    s('destination') ? `الوجهة: ${s('destination')}` : '',
    buyRequest.target_price_usd_per_ton != null ? `السعر المستهدف: ${buyRequest.target_price_usd_per_ton} USD/ton` : '',
  ].filter(Boolean).join('\n');

  const jobs: Promise<void>[] = [];
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    const base = process.env.TELEGRAM_API_BASE_URL || 'https://api.telegram.org';
    jobs.push(post(`${base}/bot${token}/sendMessage`, { chat_id: chat, text }));
  }
  const hook = process.env.NOTIFY_WEBHOOK_URL;
  if (hook) {
    jobs.push(post(hook, {
      event: 'buy_requested', text,
      buyRequest: { id: buyRequest.id, product: buyRequest.product, quantity: buyRequest.quantity, unit: buyRequest.unit, country: buyRequest.country, deliveryDuration: buyRequest.delivery_duration, targetPriceUsd: buyRequest.target_price_usd_per_ton, specs: buyRequest.specs, destination: buyRequest.destination },
    }));
  }
  await Promise.all(jobs);
}

// إشعار بعرض شراء جديد من مورد. "بأفضل جهد": أي فشل لا يؤثر على الرد ولا على الإنشاء.
export async function notifyNewBuyOffer(offer: Record<string, unknown>) {
  const s = (k: string) => (offer[k] == null ? '' : String(offer[k]));
  const text = [
    '💰 عرض سعر جديد (مورد)',
    `المنتج: ${s('product')}`,
    `الطلب المرجعي: ${s('request_id')}`,
    `المورد: @${s('supplier_username')}`,
    `السعر: ${s('price_usd_per_ton')} USD/ton`,
    `الكمية المعروضة: ${s('quantity_offered')}`,
    `مدة التسليم: ${s('delivery_duration')}`,
    s('notes') ? `ملاحظات: ${s('notes')}` : '',
  ].filter(Boolean).join('\n');

  const jobs: Promise<void>[] = [];
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    const base = process.env.TELEGRAM_API_BASE_URL || 'https://api.telegram.org';
    jobs.push(post(`${base}/bot${token}/sendMessage`, { chat_id: chat, text }));
  }
  const hook = process.env.NOTIFY_WEBHOOK_URL;
  if (hook) {
    jobs.push(post(hook, {
      event: 'buy_offer_submitted', text,
      offer: {
        product: offer.product,
        requestId: offer.request_id,
        supplierUsername: offer.supplier_username,
        priceUsd: offer.price_usd_per_ton,
        quantity: offer.quantity_offered,
        delivery: offer.delivery_duration,
      },
    }));
  }
  await Promise.all(jobs);
}
