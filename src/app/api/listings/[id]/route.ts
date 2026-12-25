import { bad } from '../../pi/_lib';
import { db } from '../../pi/_db';
import { listingToClient, parseListing, requireSupplier } from '../../_listing';

// إجراءات المورّد على قائمته: update | availability | pause | resume | delete
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSupplier(req);
  if (auth instanceof Response) return auth;
  const d = db()!;
  const { id } = await params;
  const b = await req.json().catch(() => ({}));
  const action = typeof b.action === 'string' ? b.action : '';

  const found = await d.from('listings').select('*').eq('id', id).eq('supplier_uid', auth.user.uid).limit(1);
  if (found.error) { console.error('listing select failed:', found.error.message); return bad('db_error', 500); }
  const cur = found.data?.[0];
  if (!cur) return bad('not_found', 404);

  if (action === 'delete') {
    const del = await d.from('listings').delete().eq('id', id).eq('supplier_uid', auth.user.uid);
    if (del.error) { console.error('listing delete failed:', del.error.message); return bad('db_error', 500); }
    return Response.json({ ok: true });
  }

  let patch: Record<string, unknown>;
  if (action === 'update') {
    const parsed = parseListing(b.listing ?? {});
    if ('error' in parsed) return bad(parsed.error, 400);
    // أي تعديل على قائمة منشورة أو مرفوضة يعيدها إلى المراجعة
    patch = { ...parsed.value, status: 'pending', reject_reason: null, reviewed_by: null, reviewed_at: null };
  } else if (action === 'availability') {
    if (!['available', 'limited', 'sold_out'].includes(b.availability)) return bad('invalid_availability', 400);
    patch = { availability: b.availability };
  } else if (action === 'pause') {
    if (cur.status !== 'approved') return bad('not_approved', 409);
    patch = { status: 'paused' };
  } else if (action === 'resume') {
    if (cur.status !== 'paused' || !cur.reviewed_at) return bad('not_paused', 409);
    patch = { status: 'approved' };
  } else {
    return bad('unknown_action', 400);
  }

  const upd = await d.from('listings').update(patch).eq('id', id).eq('supplier_uid', auth.user.uid).select();
  if (upd.error || !upd.data?.[0]) { console.error('listing update failed:', upd.error?.message); return bad('db_error', 500); }
  return Response.json({ ok: true, listing: listingToClient(upd.data[0]) });
}
