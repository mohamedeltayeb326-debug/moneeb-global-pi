import { authenticate } from '../../_auth';
import { bad } from '../../pi/_lib';
import { db } from '../../pi/_db';
import { listingToClient, type Row } from '../../_listing';

// كل القوائم للمسؤول (مع بيانات المورّد وحالة توثيقه)
export async function GET(req: Request) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);
  if (!user.isAdmin) return bad('forbidden', 403);

  const { data, error } = await d.from('listings').select('*').order('created_at', { ascending: false }).limit(500);
  if (error) { console.error('admin listings failed:', error.message); return bad('db_error', 500); }
  const rows = (data ?? []) as Row[];
  const uids = Array.from(new Set(rows.map((r) => String(r.supplier_uid))));
  const accs = uids.length ? await d.from('accounts').select('*').in('pi_uid', uids) : { data: [] as Row[] };
  const byUid = new Map(((accs.data ?? []) as Row[]).map((a) => [String(a.pi_uid), a]));

  return Response.json({
    listings: rows.map((r) => {
      const s = byUid.get(String(r.supplier_uid));
      return { ...listingToClient({ ...r, status: r.status }), rejectReason: r.reject_reason ?? null,
        supplier: s ? { piUsername: s.pi_username, name: (s.company_name as string) || (s.display_name as string), country: s.country, identityVerified: Boolean(s.identity_verified_at), suspended: Boolean(s.suspended) } : null };
    }),
  }, { headers: { 'Cache-Control': 'no-store' } });
}
