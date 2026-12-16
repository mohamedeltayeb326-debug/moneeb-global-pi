import { MAX_TONS, isPriced, orderTotalPi } from '../../products';
import { bad, hasKey, piCall } from '../pi/_lib';
import { db } from '../pi/_db';

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// ينشئ الطلب (pending) قبل الدفع. الإجمالي يُحسب هنا من PRICE_PI، ولا يُقبل أي مبلغ من المتصفح.
export async function POST(req: Request) {
  const d = db();
  if (!hasKey() || !d) return bad('server_not_configured', 500);

  const b = await req.json().catch(() => ({}));
  const accessToken = typeof b.accessToken === 'string' ? b.accessToken : '';
  const me = accessToken ? await piCall('/me', { bearer: accessToken }) : null;
  if (!me?.ok || typeof me.data?.uid !== 'string') return bad('unauthorized', 401);

  const name = str(b.name, 120), phone = str(b.phone, 40), country = str(b.country, 80), city = str(b.city, 80);
  const notes = str(b.notes, 500), product = str(b.product, 60);
  const quantity = Math.round(Number(b.quantity) * 1000) / 1000;

  if (!name || !phone || !country || !city) return bad('missing_fields', 400);
  if (!isPriced(product)) return bad('unknown_product', 400);
  if (!Number.isFinite(quantity) || quantity <= 0 || quantity > MAX_TONS) return bad('invalid_quantity', 400);
  const total = orderTotalPi(product, quantity);
  if (!(total > 0)) return bad('invalid_total', 400);

  // حماية بسيطة من الإغراق: 10 طلبات معلّقة كحد أقصى لكل مستخدم في الساعة
  const since = new Date(Date.now() - 3600_000).toISOString();
  const recent = await d.from('orders').select('id').eq('pi_uid', me.data.uid).eq('status', 'pending').gte('created_at', since).limit(10);
  if ((recent.data?.length ?? 0) >= 10) return bad('too_many_pending', 429);

  const { data, error } = await d.from('orders').insert({
    pi_uid: me.data.uid,
    pi_username: typeof me.data.username === 'string' ? me.data.username.slice(0, 60) : null,
    buyer_name: name, buyer_phone: phone, country, city, product,
    quantity, unit: 'ton', total_pi: total, notes: notes || null,
  }).select();

  if (error || !data?.[0]) { console.error('order insert failed:', error?.message); return bad('db_error', 500); }
  return Response.json({ orderId: data[0].id, totalPi: total });
}
