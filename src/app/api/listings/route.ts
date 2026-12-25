import { bad } from '../pi/_lib';
import { db } from '../pi/_db';
import { listingToClient, parseListing, requireSupplier } from '../_listing';

// قوائم المورّد نفسه (بكل حالاتها)
export async function GET(req: Request) {
  const auth = await requireSupplier(req);
  if (auth instanceof Response) return auth;
  const d = db()!;
  const { data, error } = await d.from('listings').select('*').eq('supplier_uid', auth.user.uid).order('created_at', { ascending: false }).limit(100);
  if (error) { console.error('listings select failed:', error.message); return bad('db_error', 500); }
  return Response.json({ listings: (data ?? []).map(listingToClient) }, { headers: { 'Cache-Control': 'no-store' } });
}

// إنشاء قائمة جديدة: تبدأ pending ولا تظهر في السوق قبل موافقة المسؤول
export async function POST(req: Request) {
  const auth = await requireSupplier(req);
  if (auth instanceof Response) return auth;
  const d = db()!;
  const parsed = parseListing(await req.json().catch(() => ({})));
  if ('error' in parsed) return bad(parsed.error, 400);

  const mine = await d.from('listings').select('id').eq('supplier_uid', auth.user.uid).limit(31);
  if ((mine.data?.length ?? 0) >= 30) return bad('too_many_listings', 429);

  const ins = await d.from('listings').insert({ supplier_uid: auth.user.uid, ...parsed.value }).select();
  if (ins.error || !ins.data?.[0]) { console.error('listing insert failed:', ins.error?.message); return bad('db_error', 500); }
  return Response.json({ ok: true, listing: listingToClient(ins.data[0]) });
}
