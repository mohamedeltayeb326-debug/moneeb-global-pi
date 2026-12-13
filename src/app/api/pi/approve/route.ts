import { PI_DEPOSIT } from '../../../products';
import { bad, hasKey, piCall } from '../_lib';
import { asText, recordPayment } from '../_db';

// الخادم يتحقق من هوية المستخدم ومن الدفعة نفسها قبل الموافقة (حتى لا يستطيع أحد التلاعب بالمبلغ من المتصفح)
export async function POST(req: Request) {
  if (!hasKey()) return bad('server_not_configured', 500);
  const { paymentId, accessToken } = await req.json().catch(() => ({}));
  if (typeof paymentId !== 'string' || typeof accessToken !== 'string') return bad('bad_request', 400);

  const me = await piCall('/me', { bearer: accessToken });
  if (!me.ok) return bad('unauthorized', 401);

  const id = encodeURIComponent(paymentId);
  const payment = await piCall(`/payments/${id}`);
  if (!payment.ok) return bad('payment_not_found', 404);

  const p = payment.data;
  const validAmount = Math.abs(Number(p.amount) - PI_DEPOSIT) < 1e-9;
  if (p.user_uid !== me.data.uid || !validAmount || p.metadata?.kind !== 'reservation_deposit') {
    return bad('payment_rejected', 403);
  }

  const approved = await piCall(`/payments/${id}/approve`, { method: 'POST' });
  if (!approved.ok) return bad('approve_failed', 502);

  await recordPayment({
    payment_id: paymentId,
    status: 'approved',
    pi_uid: asText(p.user_uid),
    pi_username: asText(me.data.username),
    amount: Number(p.amount),
    memo: asText(p.memo),
    product: asText(p.metadata?.product, 60),
    approved_at: new Date().toISOString(),
  });
  return Response.json({ ok: true });
}
