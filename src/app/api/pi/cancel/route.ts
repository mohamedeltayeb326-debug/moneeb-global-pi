import { bad, hasKey, piCall } from '../_lib';
import { db, recordPayment } from '../_db';

// إلغاء دفعة (ألغاها المستخدم أو لم تكتمل): نُغلقها عند Pi ونحوّل الطلب المعلّق إلى cancelled
export async function POST(req: Request) {
  const d = db();
  if (!hasKey() || !d) return bad('server_not_configured', 500);
  const { paymentId } = await req.json().catch(() => ({}));
  if (typeof paymentId !== 'string') return bad('bad_request', 400);

  const id = encodeURIComponent(paymentId);
  const payment = await piCall(`/payments/${id}`);
  if (!payment.ok) return bad('payment_not_found', 404);
  const p = payment.data;
  const st = p.status ?? {};
  // دفعة اكتملت أو لها معاملة موثّقة على البلوكشين: يجب إكمالها لا إلغاؤها
  if (st.developer_completed || st.transaction_verified) return bad('payment_in_progress', 409);

  if (!st.cancelled && !st.user_cancelled) await piCall(`/payments/${id}/cancel`, { method: 'POST' });

  const orderId = typeof p.metadata?.orderId === 'string' ? p.metadata.orderId : '';
  if (orderId && typeof p.user_uid === 'string') {
    await d.from('orders').update({ status: 'cancelled' }).eq('id', orderId).eq('pi_uid', p.user_uid).eq('status', 'pending');
  }
  await recordPayment({ payment_id: paymentId, status: 'cancelled', order_id: orderId || null });
  return Response.json({ ok: true });
}
