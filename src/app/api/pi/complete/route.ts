import { bad, hasKey, piCall } from '../_lib';
import { asText, db, getOrder, markPaid, recordPayment, sameAmount } from '../_db';
import { notifyPaidOrder } from '../_notify';

// يكمل الدفعة على Pi ثم يحوّل الطلب إلى paid ويولّد رمز التتبع. آمن عند التكرار (idempotent).
export async function POST(req: Request) {
  if (!hasKey() || !db()) return bad('server_not_configured', 500);
  const { paymentId, txid } = await req.json().catch(() => ({}));
  if (typeof paymentId !== 'string' || typeof txid !== 'string') return bad('bad_request', 400);

  const id = encodeURIComponent(paymentId);
  const payment = await piCall(`/payments/${id}`);
  if (!payment.ok) return bad('payment_not_found', 404);
  const p = payment.data;

  let order = await getOrder({ payment_id: paymentId });
  if (!order && typeof p.metadata?.orderId === 'string') order = await getOrder({ id: p.metadata.orderId });
  if (!order || order.pi_uid !== p.user_uid || !sameAmount(p.amount, order.total_pi)) return bad('order_mismatch', 400);

  if (order.status === 'paid') return Response.json({ ok: true, trackingCode: order.tracking_code, orderId: order.id });
  if (order.status === 'cancelled') return bad('order_cancelled', 409);

  // إن كانت الدفعة مكتملة عند Pi مسبقاً (إعادة محاولة) لا نكررها
  const finalTxid = asText(p.transaction?.txid, 200) ?? txid;
  if (!p.status?.developer_completed) {
    const done = await piCall(`/payments/${id}/complete`, { method: 'POST', body: { txid } });
    if (!done.ok) return bad('complete_failed', 502);
  }

  const paid = await markPaid(order.id, finalTxid, paymentId);
  let trackingCode: string | null = null;
  if (paid.ok) trackingCode = paid.order.tracking_code;
  else if (paid.reason === 'not_pending') trackingCode = (await getOrder({ id: order.id }))?.tracking_code ?? null; // دفعها طلب آخر متزامن
  if (!trackingCode) return bad('db_error', 500);

  await recordPayment({
    payment_id: paymentId, status: 'completed', order_id: order.id,
    pi_uid: asText(p.user_uid), amount: Number(p.amount), memo: asText(p.memo),
    product: order.product, txid: finalTxid, completed_at: new Date().toISOString(),
  });
  // إشعار صاحب المتجر مرة واحدة فقط: عند أول إتمام فعلي (لا عند التكرار)
  if (paid.ok) await notifyPaidOrder(paid.order as unknown as Record<string, unknown>);
  return Response.json({ ok: true, trackingCode, orderId: order.id });
}
