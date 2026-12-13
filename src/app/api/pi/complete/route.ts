import { bad, hasKey, piCall } from '../_lib';
import { asText, recordPayment } from '../_db';

export async function POST(req: Request) {
  if (!hasKey()) return bad('server_not_configured', 500);
  const { paymentId, txid } = await req.json().catch(() => ({}));
  if (typeof paymentId !== 'string' || typeof txid !== 'string') return bad('bad_request', 400);

  const done = await piCall(`/payments/${encodeURIComponent(paymentId)}/complete`, { method: 'POST', body: { txid } });
  if (!done.ok) return bad('complete_failed', 502);

  // Pi يعيد بيانات الدفعة بعد الإتمام: نسجّلها (upsert) حتى لو فاتنا تسجيل مرحلة الموافقة
  const d = done.data ?? {};
  await recordPayment({
    payment_id: paymentId,
    status: 'completed',
    pi_uid: asText(d.user_uid),
    amount: d.amount !== undefined ? Number(d.amount) : undefined,
    memo: asText(d.memo),
    product: asText(d.metadata?.product, 60),
    txid: asText(txid, 200),
    completed_at: new Date().toISOString(),
  });
  return Response.json({ ok: true });
}
