import { authenticate, type AuthUser } from './_auth';
import { bad } from './pi/_lib';
import { db } from './pi/_db';
import { cropIds } from '../productNames';

export type Row = Record<string, unknown>;
const AVAIL = ['available', 'limited', 'sold_out'];
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const num = (v: unknown) => (v === '' || v == null ? null : Number(v));

// تحقق من حقول القائمة (تُستخدم عند الإنشاء والتعديل). تعيد الحقول بأسماء أعمدة قاعدة البيانات.
export function parseListing(b: Row): { value: Row } | { error: string } {
  const crop = str(b.crop, 40);
  if (!cropIds.includes(crop)) return { error: 'invalid_crop' };
  const region = str(b.region, 120);
  if (region.length < 2) return { error: 'region_required' };

  const quantity = Math.round(Number(b.quantity) * 1000) / 1000;
  if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 1e7) return { error: 'invalid_quantity' };
  const unit = b.unit === 'kg' ? 'kg' : b.unit === 'ton' ? 'ton' : '';
  if (!unit) return { error: 'invalid_unit' };

  const minRaw = num(b.minOrder);
  const minOrder = minRaw == null ? null : Math.round(minRaw * 1000) / 1000;
  if (minOrder != null && (!Number.isFinite(minOrder) || minOrder <= 0 || minOrder > quantity)) return { error: 'invalid_min_order' };

  const priceRaw = num(b.indicativePricePi);
  const price = priceRaw == null ? null : Math.round(priceRaw * 1e7) / 1e7;
  if (price != null && (!Number.isFinite(price) || price <= 0 || price > 1e6)) return { error: 'invalid_price' };

  const availability = typeof b.availability === 'string' && AVAIL.includes(b.availability) ? b.availability : 'available';
  return {
    value: {
      crop, region, quantity, unit, min_order: minOrder, indicative_price_pi: price, availability,
      title: str(b.title, 100) || null, location: str(b.location, 120) || null,
      quality_specs: str(b.qualitySpecs, 500) || null, moisture_purity: str(b.moisturePurity, 200) || null,
      packaging: str(b.packaging, 200) || null, description: str(b.description, 800) || null,
    },
  };
}

export function listingToClient(r: Row) {
  return {
    id: r.id, crop: r.crop, title: r.title ?? null, region: r.region, location: r.location ?? null,
    quantity: Number(r.quantity), unit: r.unit, minOrder: r.min_order == null ? null : Number(r.min_order),
    qualitySpecs: r.quality_specs ?? null, moisturePurity: r.moisture_purity ?? null, packaging: r.packaging ?? null,
    indicativePricePi: r.indicative_price_pi == null ? null : Number(r.indicative_price_pi),
    description: r.description ?? null, availability: r.availability, status: r.status,
    rejectReason: r.status === 'rejected' ? r.reject_reason ?? null : null, createdAt: r.created_at,
  };
}

// مورّد مسجَّل وغير موقوف (للعمليات التجارية على قوائمه)
export async function requireSupplier(req: Request): Promise<{ user: AuthUser; account: Row } | Response> {
  const d = db();
  if (!d) return bad('server_not_configured', 500);
  const user = await authenticate(req);
  if (!user) return bad('unauthorized', 401);
  const { data, error } = await d.from('accounts').select('*').eq('pi_uid', user.uid).limit(1);
  if (error) { console.error('account select failed:', error.message); return bad('db_error', 500); }
  const account = data?.[0] as Row | undefined;
  if (!account) return bad('no_account', 403);
  if (account.role !== 'supplier') return bad('suppliers_only', 403);
  if (account.suspended) return bad('suspended', 403);
  return { user, account };
}
