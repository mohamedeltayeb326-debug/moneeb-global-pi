import { authenticate } from '../../../_auth';
import { bad } from '../../../pi/_lib';
import { db } from '../../../pi/_db';

// تغيير حالة طلب عرض سعر: pending | quoted | closed
// عند status === 'quoted' يُشترط سعر صالح وتُخزّن حقول السعر مع الحالة في UPDATE واحد.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const admin = await authenticate(req);
  if (!admin) return bad('unauthorized', 401);
  if (!admin.isAdmin) return bad('forbidden', 403);

  const { id } = await params;
  const b = await req.json().catch(() => ({}));
  const status = typeof b.status === 'string' ? b.status : '';
  if (!['pending', 'quoted', 'closed'].includes(status)) return bad('invalid_status', 400);

  const found = await d.from('quotes').select('*').eq('id', id).limit(1);
  if (found.error) return bad('db_error', 500);
  if (!found.data?.[0]) return bad('not_found', 404);

  const updates: Record<string, unknown> = { status };

  if (status === 'quoted') {
    const price = Number(b.price_per_unit);
    const priceUnit = typeof b.price_unit === 'string' ? b.price_unit : '';
    const currency = typeof b.currency === 'string' ? b.currency : '';
    const validUntil = typeof b.valid_until === 'string' ? b.valid_until : '';
    const priceNote = typeof b.price_note === 'string' ? b.price_note.trim() : '';

    if (!Number.isFinite(price) || price <= 0) return bad('price_required', 400);
    if (!['ton', 'kg', 'piece'].includes(priceUnit)) return bad('invalid_price_unit', 400);
    if (!['USD', 'Pi'].includes(currency)) return bad('invalid_currency', 400);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(validUntil)) return bad('invalid_valid_until', 400);

    updates.price_per_unit = price;
    updates.price_unit = priceUnit;
    updates.currency = currency;
    updates.valid_until = validUntil;
    if (priceNote) updates.price_note = priceNote;
  }

  const upd = await d.from('quotes').update(updates).eq('id', id).select();
  if (upd.error || !upd.data?.[0]) return bad('db_error', 500);
  return Response.json({ ok: true });
}
