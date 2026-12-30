import { bad } from '../../pi/_lib';
import { db } from '../../pi/_db';
import { rateLimit, clientIp } from '../../_ratelimit';

export const dynamic = 'force-dynamic';

// واجهة التتبع العامة: تعيد الحالة فقط (بدون أي بيانات شخصية). رمز التتبع هو "المفتاح".
export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const rl = rateLimit(`track:${clientIp(req)}`, 30, 60_000);
  if (!rl.allowed) return bad('too_many_requests', 429);

  const { code: raw } = await params;
  let code = raw;
  try { code = decodeURIComponent(raw); } catch {}
  code = code.trim().toUpperCase();
  if (!/^[A-Z0-9-]{4,20}$/.test(code)) return bad('not_found', 404);

  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const noStore = { headers: { 'Cache-Control': 'no-store' } };

  const o = await d.from('orders').select('tracking_code, product, quantity, unit, stage, paid_at')
    .eq('tracking_code', code).eq('status', 'paid').limit(1);
  if (o.error) { console.error('track query failed:', o.error.message); return bad('db_error', 500); }
  const r = o.data?.[0];
  if (r) {
    return Response.json({
      code: r.tracking_code, productId: r.product, quantity: Number(r.quantity), unit: r.unit,
      stage: Number(r.stage) || 0, paidAt: r.paid_at,
    }, noStore);
  }

  // توافق مع شحنات قديمة في جدول shipments (إن وُجد)
  const s = await d.from('shipments').select('code, crop_name, current_stage').eq('code', code).limit(1);
  const legacy = !s.error ? s.data?.[0] : null;
  if (legacy) return Response.json({ code: legacy.code, productName: legacy.crop_name, stage: Number(legacy.current_stage) || 0 }, noStore);

  return bad('not_found', 404);
}
