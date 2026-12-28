import { authenticate } from '../../../_auth';
import { bad } from '../../../pi/_lib';
import { db } from '../../../pi/_db';

// تغيير حالة طلب عرض سعر: pending | quoted | closed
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

  const upd = await d.from('quotes').update({ status }).eq('id', id).select();
  if (upd.error || !upd.data?.[0]) return bad('db_error', 500);
  return Response.json({ ok: true });
}
