import { authenticate } from '../../_auth';
import { bad } from '../../pi/_lib';
import { db } from '../../pi/_db';
import { notifyNewBuyRequest } from '../../pi/_notify';
import { cropIds } from '../../../productNames';

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// قائمة طلبات الشراء للمسؤول فقط، الأحدث أولاً (مع بيانات الحساب للعرض الداخلي فقط)
export async function GET(req: Request) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);
  if (!user.isAdmin) return bad('forbidden', 403);

  const { data, error } = await d
    .from('buy_requests')
    .select('*, accounts(pi_username, display_name, country, city, phone)')
    .order('created_at', { ascending: false })
    .limit(500);
  if (error) { console.error('admin buy requests failed:', error.message); return bad('db_error', 500); }
  return Response.json({ buyRequests: data ?? [] }, { headers: { 'Cache-Control': 'no-store' } });
}

// نشر طلب شراء من الإدارة نيابة عن مشتري خارجي لا يملك حساب Pi.
// يُنشأ بحالة approved مباشرة (النشر إجراء إداري معتمد) و source = admin و buyer_uid فارغ.
// يُسجَّل الإجراء في audit_log ويُرسَل إشعار بأفضل جهد.
export async function POST(req: Request) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const admin = await authenticate(req);
  if (!admin) return bad('unauthorized', 401);
  if (!admin.isAdmin) return bad('forbidden', 403);

  const b = await req.json().catch(() => ({}));
  const product = str(b.product, 60);
  const quantity = Math.round(Number(b.quantity) * 1000) / 1000;
  const unit = typeof b.unit === 'string' && b.unit.trim() ? b.unit.trim().slice(0, 20) : 'ton';
  const country = str(b.country, 80);
  const deliveryDuration = str(b.deliveryDuration, 80);
  const specs = str(b.specs, 500) || null;
  const destination = str(b.destination, 200) || null;
  const buyerLabel = str(b.buyerLabel, 120) || null;
  const buyerContact = str(b.buyerContact, 120) || null;
const tpRaw = b.targetPriceUsdPerTon ?? b.target_price_usd_per_ton;
const targetPrice = tpRaw != null && tpRaw !== '' ? Number(tpRaw) : null;
if (targetPrice != null && (!Number.isFinite(targetPrice) || targetPrice <= 0 || targetPrice >= 100000)) return bad('invalid_target_price', 400);
  if (!product || !country || !deliveryDuration) return bad('missing_fields', 400);
  if (!cropIds.includes(product)) return bad('invalid_product', 400);
  if (!Number.isFinite(quantity) || quantity <= 0) return bad('invalid_quantity', 400);
  if (!['ton', 'kg'].includes(unit)) return bad('invalid_unit', 400);

  const now = new Date().toISOString();
  const { data, error } = await d.from('buy_requests').insert({
    buyer_uid: null, source: 'admin', buyer_label: buyerLabel, buyer_contact: buyerContact,
    product, quantity, unit, country, delivery_duration: deliveryDuration, specs, destination, target_price_usd_per_ton: targetPrice,
    status: 'approved', reviewed_by: admin.username, reviewed_at: now,
  }).select('id, product, quantity, unit, country, delivery_duration, specs, destination, status, created_at');

  if (error || !data?.[0]) { console.error('admin buy request insert failed:', error?.message); return bad('db_error', 500); }

  await d.from('audit_log').insert({
    actor_uid: admin.uid, actor_username: admin.username, action: 'buy_request_publish',
    target_uid: null, details: { id: data[0].id, product, source: 'admin' },
  });

  // إشعار بأفضل جهد: يُawait قبل إنهاء الرد، وفشله لا يؤثر على رد 201 ولا على الإنشاء.
  try { await notifyNewBuyRequest(data[0]); } catch { /* يُسجّل الخطأ داخل _notify.ts ولا يُوقِف الرد */ }

  return Response.json({ ok: true, buyRequest: data[0] }, { status: 201 });
}
