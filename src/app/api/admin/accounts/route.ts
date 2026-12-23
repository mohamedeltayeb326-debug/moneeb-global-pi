import { authenticate } from '../../_auth';
import { bad, hasKey } from '../../pi/_lib';
import { db } from '../../pi/_db';

// قائمة الحسابات للمسؤول فقط
export async function GET(req: Request) {
  const d = db();
  if (!hasKey() || !d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);
  if (!user.isAdmin) return bad('forbidden', 403);

  const { data, error } = await d.from('accounts').select('*').order('created_at', { ascending: false }).limit(500);
  if (error) { console.error('admin list failed:', error.message); return bad('db_error', 500); }
  const accounts = (data ?? []).map((r) => ({
    uid: r.pi_uid, piUsername: r.pi_username, role: r.role, displayName: r.display_name, companyName: r.company_name,
    country: r.country, city: r.city, phone: r.phone, email: r.email, businessType: r.business_type, crops: r.crops ?? [],
    regions: r.regions, about: r.about, identityVerifiedAt: r.identity_verified_at, identityVerifiedBy: r.identity_verified_by,
    qualityVerifiedAt: r.quality_verified_at, qualityRef: r.quality_ref, suspended: r.suspended, adminNotes: r.admin_notes, createdAt: r.created_at,
  }));
  return Response.json({ accounts }, { headers: { 'Cache-Control': 'no-store' } });
}
