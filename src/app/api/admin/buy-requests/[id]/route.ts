import { authenticate } from '../../../_auth';
import { bad } from '../../../pi/_lib';
import { db } from '../../../pi/_db';

// اعتماد أو رفض طلب شراء (مع سبب إلزامي للرفض)، ويُسجَّل الإجراء في audit_log.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const admin = await authenticate(req);
  if (!admin) return bad('unauthorized', 401);
  if (!admin.isAdmin) return bad('forbidden', 403);

  const { id } = await params;
  const b = await req.json().catch(() => ({}));
  const action = typeof b.action === 'string' ? b.action : '';
  if (!['approve', 'reject'].includes(action)) return bad('unknown_action', 400);

  const found = await d.from('buy_requests').select('*').eq('id', id).limit(1);
  if (found.error) return bad('db_error', 500);
  const cur = found.data?.[0];
  if (!cur) return bad('not_found', 404);

  const now = new Date().toISOString();
  let patch: Record<string, unknown> = {};
  let details: Record<string, unknown> = {};

  if (action === 'approve') {
    patch = { status: 'approved', rejection_reason: null, reviewed_by: admin.username, reviewed_at: now };
  } else if (action === 'reject') {
    const reason = typeof b.reason === 'string' ? b.reason.trim().slice(0, 300) : '';
    if (reason.length < 3) return bad('reason_required', 400);
    patch = { status: 'rejected', rejection_reason: reason, reviewed_by: admin.username, reviewed_at: now };
    details = { reason };
  }

  const upd = await d.from('buy_requests').update(patch).eq('id', id).select();
  if (upd.error || !upd.data?.[0]) return bad('db_error', 500);

  await d.from('audit_log').insert({ actor_uid: admin.uid, actor_username: admin.username, action: `buy_request_${action}`, target_uid: String(cur.buyer_uid), details: { id, ...details } });
  return Response.json({ ok: true });
}
