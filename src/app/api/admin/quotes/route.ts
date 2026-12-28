import { authenticate } from '../../_auth';
import { bad } from '../../pi/_lib';
import { db } from '../../pi/_db';

// قائمة طلبات عروض السعر للمسؤول فقط، الأحدث أولاً
export async function GET(req: Request) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);
  if (!user.isAdmin) return bad('forbidden', 403);

  const { data, error } = await d.from('quotes').select('*').order('created_at', { ascending: false }).limit(500);
  if (error) { console.error('admin quotes failed:', error.message); return bad('db_error', 500); }

  return Response.json({ quotes: data ?? [] }, { headers: { 'Cache-Control': 'no-store' } });
}
