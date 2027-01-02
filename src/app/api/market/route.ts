import { bad } from '../pi/_lib';
import { db } from '../pi/_db';
import { listingToClient, type Row } from '../_listing';

export const dynamic = 'force-dynamic';

// السوق العام (بدون تسجيل دخول): قوائم موافَق عليها فقط، من موردين موثّقي الهوية وغير موقوفين.
// لا نعرض هاتف المورّد ولا بريده. الشارات تُشتق من حقول وضعها المسؤول فقط.
export async function GET(req: Request) {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const url = new URL(req.url);
  const crop = url.searchParams.get('crop') ?? '';
  const region = (url.searchParams.get('region') ?? '').trim().toLowerCase();

  let q = d.from('listings').select('*').eq('status', 'approved');
  if (crop) q = q.eq('crop', crop);
  const { data, error } = await q.order('created_at', { ascending: false }).limit(300);
  if (error) { console.error('market query failed:', error.message); return bad('db_error', 500); }
  const rows = (data ?? []) as Row[];

  const uids = Array.from(new Set(rows.map((r) => String(r.supplier_uid))));
  const accs = uids.length ? await d.from('accounts').select('*').in('pi_uid', uids) : { data: [] as Row[], error: null };
  if (accs.error) { console.error('market accounts failed:', accs.error.message); return bad('db_error', 500); }
  const byUid = new Map((accs.data as Row[]).map((a) => [String(a.pi_uid), a]));

  const listings = rows
    .map((r) => ({ r, s: byUid.get(String(r.supplier_uid)) }))
    .filter(({ s }) => s && s.identity_verified_at && !s.suspended)
    .filter(({ r }) => !region || (r.region as string).toLowerCase().includes(region))
    .map(({ r, s }) => {
      const qv = Boolean(s!.quality_verified_at);
      const base = listingToClient(r);
      const { rejectReason, status, createdAt, ...publicBase } = base;
      return {
        ...publicBase,
        qualitySpecs: qv ? base.qualitySpecs : null,
        moisturePurity: qv ? base.moisturePurity : null,
        supplier: {
          country: s!.country,
          identityVerified: true, qualityVerified: qv, qualityRef: qv ? s!.quality_ref ?? null : null,
        },
      };
    });

  return Response.json({ listings }, { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=120' } });
}
