import { authenticate } from '../_auth';
import { bad, hasKey } from '../pi/_lib';
import { db } from '../pi/_db';
import { cropIds } from '../../productNames';
import { toClient, type Row } from '../_account';

const BUYER_TYPES = ['importer', 'distributor', 'processor', 'retailer'];
const SUPPLIER_TYPES = ['farmer', 'cooperative', 'trader', 'exporter'];

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function GET(req: Request) {
  const d = db();
  if (!hasKey() || !d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);

  const { data, error } = await d.from('accounts').select('*').eq('pi_uid', user.uid).limit(1);
  if (error) { console.error('account select failed:', error.message); return bad('db_error', 500); }
  return Response.json({ account: data?.[0] ? toClient(data[0]) : null, isAdmin: user.isAdmin }, { headers: { 'Cache-Control': 'no-store' } });
}

// إنشاء أو تعديل الحساب الشخصي. حقول التوثيق لا تُقبل من المتصفح مطلقاً.
export async function POST(req: Request) {
  const d = db();
  if (!hasKey() || !d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);

  const b = await req.json().catch(() => ({}));
  const role = b.role === 'buyer' || b.role === 'supplier' ? (b.role as 'buyer' | 'supplier') : null;
  if (!role) return bad('invalid_role', 400);

  const display_name = str(b.displayName, 120), country = str(b.country, 80), phone = str(b.phone, 40);
  const company_name = str(b.companyName, 120), city = str(b.city, 80), email = str(b.email, 120);
  const regions = str(b.regions, 200), about = str(b.about, 500), business_type = str(b.businessType, 30);

  if (display_name.length < 2 || country.length < 2) return bad('missing_fields', 400);
  if (!/^[+0-9 ()-]{5,40}$/.test(phone)) return bad('invalid_phone', 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad('invalid_email', 400);
  if (!(role === 'buyer' ? BUYER_TYPES : SUPPLIER_TYPES).includes(business_type)) return bad('invalid_business_type', 400);

  const crops = Array.isArray(b.crops) ? Array.from(new Set((b.crops as unknown[]).filter((c): c is string => typeof c === 'string' && cropIds.includes(c)))) : [];
  if (role === 'supplier' && crops.length === 0) return bad('crops_required', 400);

  const existing = await d.from('accounts').select('*').eq('pi_uid', user.uid).limit(1);
  if (existing.error) { console.error('account select failed:', existing.error.message); return bad('db_error', 500); }
  const prev = existing.data?.[0] as Row | undefined;

  const profile = { pi_username: user.username, display_name, company_name: company_name || null, country, city: city || null, phone, email: email || null, business_type, crops, regions: regions || null, about: about || null };

  if (!prev) {
    const ins = await d.from('accounts').insert({ pi_uid: user.uid, role, ...profile }).select();
    if (ins.error || !ins.data?.[0]) { console.error('account insert failed:', ins.error?.message); return bad('db_error', 500); }
    return Response.json({ ok: true, account: toClient(ins.data[0]), identityReset: false });
  }

  // الدور ثابت بعد التسجيل (حتى لا يتحايل أحد على التوثيق بتغييره)
  if (prev.role !== role) return bad('role_locked', 409);

  // تغيير بيانات الهوية يُسقط التوثيق ويستلزم مراجعة جديدة
  const identityChanged = prev.display_name !== display_name || (prev.company_name ?? '') !== company_name || prev.country !== country || prev.phone !== phone;
  const reset = identityChanged && Boolean(prev.identity_verified_at);
  const patch: Row = { ...profile };
  if (reset) Object.assign(patch, { identity_verified_at: null, identity_verified_by: null, quality_verified_at: null, quality_verified_by: null, quality_ref: null });

  const upd = await d.from('accounts').update(patch).eq('pi_uid', user.uid).select();
  if (upd.error || !upd.data?.[0]) { console.error('account update failed:', upd.error?.message); return bad('db_error', 500); }
  return Response.json({ ok: true, account: toClient(upd.data[0]), identityReset: reset });
}
