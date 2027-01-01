import { authenticate } from '../../../_auth';
import { bad } from '../../../pi/_lib';
import { db } from '../../../pi/_db';
import { notifyNewBuyOffer } from '../../../pi/_notify';
import { PI_USD_REFERENCE } from '../../../../products';

// POST /api/buy-requests/:id/offers – supplier creates an offer on an approved buy request
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);
  // Supplier role required
  const { data: acc, error: accErr } = await d.from('accounts').select('role, pi_username').eq('pi_uid', user.uid).limit(1);
  if (accErr) return bad('db_error', 500);
  if (!acc?.[0] || acc[0].role !== 'supplier') return bad('suppliers_only', 403);

  const { id } = await params;
  // Verify buy request exists and approved
  const brRes = await d.from('buy_requests').select('id, status, product').eq('id', id).limit(1);
  if (brRes.error) return bad('db_error', 500);
  const br = brRes.data?.[0];
  if (!br) return bad('not_found', 404);
  if (br.status !== 'approved') return bad('buy_request_not_approved', 400);

  const b = await req.json().catch(() => ({}));
  const priceUsdPerTon = Number(b.priceUsdPerTon);
  const quantityOffered = Number(b.quantityOffered);
  const deliveryDuration = typeof b.deliveryDuration === 'string' ? b.deliveryDuration.trim().slice(0, 80) : '';
  const notes = typeof b.notes === 'string' ? b.notes.trim().slice(0, 500) : null;

  if (!Number.isFinite(priceUsdPerTon) || priceUsdPerTon <= 0 || priceUsdPerTon >= 100000) return bad('invalid_price_usd_per_ton', 400);
  if (!Number.isFinite(quantityOffered) || quantityOffered <= 0) return bad('invalid_quantity_offered', 400);
  if (!deliveryDuration) return bad('missing_delivery_duration', 400);

  // Unique active offer per supplier per request – try insert, catch conflict
  const insert = {
    buy_request_id: id,
    supplier_uid: user.uid,
    price_usd_per_ton: priceUsdPerTon,
    price_pi_per_unit: priceUsdPerTon / PI_USD_REFERENCE,
    quantity_offered: quantityOffered,
    delivery_duration: deliveryDuration,
    notes,
    status: 'pending',
  } as any;

  const { data, error } = await d.from('buy_offers').insert(insert).select('id, status');
  if (error) {
    if (error.message?.includes('unique')) {
      return bad('offer_exists', 409);
    }
    console.error('buy offer insert error:', error.message);
    return bad('db_error', 500);
  }
  const offer = data?.[0];
  // Notify admin
  if (offer && typeof offer.id === 'string') {
    try { await notifyNewBuyOffer({ ...insert, product: br.product, request_id: id, supplier_username: acc[0].pi_username }); } catch (e) { /* ignore */ }
  }
  return Response.json({ ok: true, offerId: offer?.id, status: offer?.status }, { status: 201 });
}
