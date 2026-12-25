import { authenticate } from '../../../_auth';
import { bad } from '../../../pi/_lib';
import { db } from '../../../pi/_db';

// قرارات المسؤول على قائمة: approve | reject | unapprove | delete. كلها تُسجَّل في audit_log.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const admin = await authenticate(req);
  if (!admin) return bad('unauthorized', 401);
  if (!admin.isAdmin) return bad('forbidden', 403);

  const { id } = await params;
  const b = await req.json().catch(() => ({}));
  const action = typeof b.action === 'string' ? b.action : '';

  const found = await d.from('listings').select('*').eq('id', id).limit(1);
  if (found.error) return bad('db_error', 500);
  const cur = found.data?.[0];
  if (!cur) return bad('not_found', 404);

  const now = new Date().toISOString();
  let patch: Record<string, unknown> = {};
  let details: Record<string, unknown> = {};

  if (action === 'approve') {
    // لا تُنشر قائمة مورّد غير موثّق الهوية أو موقوف
    const acc = await d.from('accounts').select('*').eq('pi_uid', cur.supplier_uid).limit(1);
    const s = acc.data?.[0];
    if (!s || !s.identity_verified_at) return bad('supplier_not_verified', 409);
    if (s.suspended) return bad('supplier_suspended', 409);
    patch = { status: 'approved', reject_reason: null, reviewed_by: admin.username, reviewed_at: now };
  } else if (action === 'reject') {
    const reason = typeof b.reason === 'string' ? b.reason.trim().slice(0, 300) : '';
    if (reason.length < 3) return bad('reason_required', 400);
    patch = { status: 'rejected', reject_reason: reason, reviewed_by: admin.username, reviewed_at: now };
    details = { reason };
  } else if (action === 'unapprove') {
    patch = { status: 'pending', reviewed_by: null, reviewed_at: null };
  } else if (action === 'delete') {
    const del = await d.from('listings').delete().eq('id', id);
    if (del.error) return bad('db_error', 500);
    await d.from('audit_log').insert({ actor_uid: admin.uid, actor_username: admin.username, action: 'listing_delete', target_uid: String(cur.supplier_uid), details: { id } });
    return Response.json({ ok: true });
  } else {
    return bad('unknown_action', 400);
  }

  const upd = await d.from('listings').update(patch).eq('id', id).select();
  if (upd.error || !upd.data?.[0]) return bad('db_error', 500);
  await d.from('audit_log').insert({ actor_uid: admin.uid, actor_username: admin.username, action: `listing_${action}`, target_uid: String(cur.supplier_uid), details: { id, ...details } });
  return Response.json({ ok: true });
}
