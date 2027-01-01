import { authenticate } from '../../../_auth';
import { bad } from '../../../pi/_lib';
import { db } from '../../../pi/_db';

// POST /api/admin/buy-offers/:id – approve/reject an offer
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

  const status = action === 'approve' ? 'approved' : 'rejected';
  const now = new Date().toISOString();

  const { error } = await d
    .from('buy_offers')
    .update({ status, reviewed_by: admin.username, reviewed_at: now })
    .eq('id', id);

  if (error) return bad('db_error', 500);

  await d.from('audit_log').insert({ 
    actor_uid: admin.uid, 
    actor_username: admin.username, 
    action: `buy_offer_${action}`, 
    details: { id } 
  });

  return Response.json({ ok: true, status });
}
