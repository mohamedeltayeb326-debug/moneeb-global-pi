import { bad, hasKey, piCall } from '../_lib';
import { recordPayment } from '../_db';

export async function POST(req: Request) {
  if (!hasKey()) return bad('server_not_configured', 500);
  const { paymentId } = await req.json().catch(() => ({}));
  if (typeof paymentId !== 'string') return bad('bad_request', 400);

  const res = await piCall(`/payments/${encodeURIComponent(paymentId)}/cancel`, { method: 'POST' });
  if (!res.ok) return bad('cancel_failed', 502);

  await recordPayment({ payment_id: paymentId, status: 'cancelled' });
  return Response.json({ ok: true });
}
