import { authenticate } from '../_auth';
import { bad } from '../pi/_lib';
import { db } from '../pi/_db';
import { notifyNewBuyRequest } from '../pi/_notify';
import { cropIds } from '../../productNames';

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// اللوحة العامة: طلبات الشراء المعتمدة فقط، zonder buyer_uid نهائياً. متاحة للزوار بدون تسجيل دخول.
export async function GET(req: Request) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const { data, error } = await d
    .from('buy_requests')
    .select('id, product, quantity, unit, country, delivery_duration, specs, destination, target_price_usd_per_ton, status, created_at')
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
    .limit(300);
  if (error) { console.error('buy requests public failed:', error.message); return bad('db_error', 500); }
  return Response.json({ buyRequests: data ?? [] }, { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=120' } });
}

// إنشاء طلب شراء جديد من مشتري مسجل. يُنشأ بحالة pending ويُرسَل إشعار للإدارة بأفضل جهد.
export async function POST(req: Request) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);

  // فقط المشترين يمكنهم نشر طلب شراء
  const { data: acc, error: accErr } = await d.from('accounts').select('role').eq('pi_uid', user.uid).limit(1);
  if (accErr) { console.error('account select failed:', accErr.message); return bad('db_error', 500); }
  if (!acc?.[0] || acc[0].role !== 'buyer') return bad('buyers_only', 403);

  const b = await req.json().catch(() => ({}));
  const product = str(b.product, 60);
  const quantity = Math.round(Number(b.quantity) * 1000) / 1000;
  const unit = typeof b.unit === 'string' && b.unit.trim() ? b.unit.trim().slice(0, 20) : 'ton';
  const country = str(b.country, 80);
  const deliveryDuration = str(b.deliveryDuration, 80);
  const specs = str(b.specs, 500) || null;
  const destination = str(b.destination, 200) || null;
  const targetPriceUsdPerTon = Number(b.targetPriceUsdPerTon) || null;

  if (!product || !country || !deliveryDuration) return bad('missing_fields', 400);
  if (!cropIds.includes(product)) return bad('invalid_product', 400);
  if (!Number.isFinite(quantity) || quantity <= 0) return bad('invalid_quantity', 400);
  if (!['ton', 'kg'].includes(unit)) return bad('invalid_unit', 400);
  if (targetPriceUsdPerTon !== null && (targetPriceUsdPerTon <= 0 || targetPriceUsdPerTon >= 100000)) return bad('invalid_target_price', 400);

  const { data, error } = await d.from('buy_requests').insert({
    buyer_uid: user.uid, product, quantity, unit, country, delivery_duration: deliveryDuration, specs, destination, target_price_usd_per_ton: targetPriceUsdPerTon,
  }).select('id, product, quantity, unit, country, delivery_duration, specs, destination, target_price_usd_per_ton, status, created_at');

  if (error || !data?.[0]) { console.error('buy request insert failed:', error?.message); return bad('db_error', 500); }

  // إشعار بأفضل جهد: يُawait قبل إنهاء الرد، وفشله لا يؤثر على رد 201 ولا على الإنشاء.
  try { await notifyNewBuyRequest(data[0]); } catch { /* يُسجّل الخطأ داخل _notify.ts ولا يُوقِف الرد */ }

  return Response.json({ ok: true, buyRequest: data[0] }, { status: 201 });
}
