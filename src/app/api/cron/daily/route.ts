import { bad } from '../../pi/_lib';
import { db } from '../../pi/_db';

export const dynamic = 'force-dynamic';

// مهمة يومية (Vercel Cron): تُبقي مشروع Supabase المجاني نشطاً وتلغي الطلبات المعلّقة القديمة.
// تعمل فقط إذا ضُبط CRON_SECRET في Vercel (يرسله Vercel تلقائياً في ترويسة Authorization).
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) return bad('unauthorized', 401);
  const d = db();
  if (!d) return bad('server_not_configured', 500);

  // نلغي فقط الطلبات المعلّقة التي لم تُربط بدفعة Pi (غير المرتبطة قد تكون مدفوعة فعلاً وتحتاج مراجعة يدوية)
  const cutoff = new Date(Date.now() - 24 * 3600_000).toISOString();
  const r = await d.from('orders').update({ status: 'cancelled' }).eq('status', 'pending').is('payment_id', null).lt('created_at', cutoff).select('id');
  if (r.error) { console.error('cron cleanup failed:', r.error.message); return bad('db_error', 500); }
  return Response.json({ ok: true, cancelledOrders: r.data?.length ?? 0 });
}
