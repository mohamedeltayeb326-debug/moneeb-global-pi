import { authenticate } from '../../../_auth';
import { bad, hasKey } from '../../../pi/_lib';
import { db } from '../../../pi/_db';

type Row = Record<string, unknown>;

// إجراءات المسؤول على حساب: توثيق الهوية، توثيق الجودة (منفصل)، إيقاف، ملاحظة. كل إجراء يُسجَّل في audit_log.
export async function POST(req: Request, { params }: { params: Promise<{ uid: string }> }) {
  const d = db();
  if (!hasKey() || !d) return bad('server_not_configured', 500);
  const admin = await authenticate(req);
  if (!admin) return bad('unauthorized', 401);
  if (!admin.isAdmin) return bad('forbidden', 403);

  const { uid: rawUid } = await params;
  let uid = rawUid;
  try { uid = decodeURIComponent(rawUid); } catch {}
  const b = await req.json().catch(() => ({}));
  const action = typeof b.action === 'string' ? b.action : '';

  const found = await d.from('accounts').select('*').eq('pi_uid', uid).limit(1);
  if (found.error) { console.error('admin select failed:', found.error.message); return bad('db_error', 500); }
  const target = found.data?.[0] as Row | undefined;
  if (!target) return bad('not_found', 404);

  const now = new Date().toISOString();
  let patch: Row;
  let details: Row = {};

  switch (action) {
    case 'verify_identity':
      patch = { identity_verified_at: now, identity_verified_by: admin.username };
      break;
    case 'revoke_identity': // سحب الهوية يسحب الجودة معها (الجودة تحتاج هوية موثّقة)
      patch = { identity_verified_at: null, identity_verified_by: null, quality_verified_at: null, quality_verified_by: null, quality_ref: null };
      break;
    case 'verify_quality': {
      if (target.role !== 'supplier') return bad('suppliers_only', 400);
      if (!target.identity_verified_at) return bad('identity_required', 409);
      const reference = typeof b.reference === 'string' ? b.reference.trim().slice(0, 200) : '';
      if (reference.length < 3) return bad('reference_required', 400);
      patch = { quality_verified_at: now, quality_verified_by: admin.username, quality_ref: reference };
      details = { reference };
      break;
    }
    case 'revoke_quality':
      patch = { quality_verified_at: null, quality_verified_by: null, quality_ref: null };
      break;
    case 'suspend':
      patch = { suspended: true };
      break;
    case 'unsuspend':
      patch = { suspended: false };
      break;
    case 'note': {
      const note = typeof b.note === 'string' ? b.note.trim().slice(0, 1000) : '';
      patch = { admin_notes: note || null };
      break;
    }
    default:
      return bad('unknown_action', 400);
  }

  const upd = await d.from('accounts').update(patch).eq('pi_uid', uid).select();
  if (upd.error || !upd.data?.[0]) { console.error('admin update failed:', upd.error?.message); return bad('db_error', 500); }

  const log = await d.from('audit_log').insert({ actor_uid: admin.uid, actor_username: admin.username, action, target_uid: uid, details });
  if (log.error) console.error('audit insert failed:', log.error.message);

  return Response.json({ ok: true });
}
