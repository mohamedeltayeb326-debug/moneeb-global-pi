import { bad, hasKey, piCall } from '../_lib';
import { asText, db, getOrder, recordPayment, sameAmount } from '../_db';

// يوافق على الدفعة فقط إذا: المستخدم هو صاحب الطلب، والطلب pending، والمبلغ = إجمالي الطلب في قاعدة البيانات،
// والدفعة لم تُغلق ولم تُلغَ. لا نثق بأي مبلغ قادم من المتصفح.
export async function POST(req: Request) {
  const d = db();
  if (!hasKey() || !d) return bad('server_not_configured', 500);
  const { paymentId, accessToken } = await req.json().catch(() => ({}));
  if (typeof paymentId !== 'string' || typeof accessToken !== 'string') return bad('bad_request', 400);

  const me = await piCall('/me', { bearer: accessToken });
  if (!me.ok) return bad('unauthorized', 401);

  const id = encodeURIComponent(paymentId);
  const payment = await piCall(`/payments/${id}`);
  if (!payment.ok) return bad('payment_not_found', 404);
  const p = payment.data;
  const st = p.status ?? {};
  if (st.developer_completed || st.cancelled || st.user_cancelled) return bad('payment_closed', 409);

  const orderId = typeof p.metadata?.orderId === 'string' ? p.metadata.orderId : '';
  const order = orderId ? await getOrder({ id: orderId }) : null;
  const valid =
    order &&
    order.status === 'pending' &&
    order.pi_uid === me.data.uid &&
    p.user_uid === me.data.uid &&
    sameAmount(p.amount, order.total_pi) &&
    (!order.payment_id || order.payment_id === paymentId);
  if (!valid || !order) {
    console.warn('approve rejected', { paymentId, orderId });
    return bad('payment_rejected', 400);
  }

  // نربط الدفعة بالطلب أولاً (payment_id فريد: لا يمكن ربطها بطلبين)
  const link = await d.from('orders')
    .update({ payment_id: paymentId, pi_username: asText(me.data.username, 60) })
    .eq('id', order.id).eq('status', 'pending').select();
  if (link.error || !link.data?.length) { console.error('link failed:', link.error?.message); return bad('db_error', 500); }

  const approved = await piCall(`/payments/${id}/approve`, { method: 'POST' });
  if (!approved.ok) return bad('approve_failed', 502);

  await recordPayment({
    payment_id: paymentId, status: 'approved', order_id: order.id,
    pi_uid: asText(p.user_uid), pi_username: asText(me.data.username),
    amount: Number(p.amount), memo: asText(p.memo), product: order.product,
    approved_at: new Date().toISOString(),
  });
  return Response.json({ ok: true });
}
