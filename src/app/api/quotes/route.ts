import { db } from '../pi/_db';
import { notifyNewQuote } from '../pi/_notify';
import { rateLimit, clientIp } from '../_ratelimit';

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const rl = rateLimit(`quote-create:${clientIp(req)}`, 5, 60 * 60_000);
  if (!rl.allowed) return Response.json({ error: 'too_many_requests' }, { status: 429 });

  const d = db();
  if (!d) return Response.json({ error: 'server_not_configured' }, { status: 500 });

  const b = await req.json().catch(() => ({}));

  const name = str(b.name, 120);
  const phone = str(b.phone, 40);
  const country = str(b.country, 80);
  const city = str(b.city, 80);
  const section = str(b.section, 20);
  const product = str(b.product, 60);
  const quantity = str(b.quantity, 40);
  const notes = str(b.notes, 500);
  const unit = typeof b.unit === 'string' && b.unit.trim() ? b.unit.trim().slice(0, 20) : 'piece';

  if (!name || !country || !city || !product || !quantity) {
    return Response.json({ error: 'missing_fields' }, { status: 400 });
  }
  if (!['crops', 'equipment', 'fertilizers', 'lands'].includes(section)) {
    return Response.json({ error: 'invalid_section' }, { status: 400 });
  }
  // phone: at least 9 digits
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 9) {
    return Response.json({ error: 'invalid_phone' }, { status: 400 });
  }

  const { data, error } = await d.from('quotes').insert({
    buyer_name: name, buyer_phone: phone, country, city, section, product, quantity,
    unit, notes: notes || null,
  }).select('id');

  if (error || !data?.[0]) {
    console.error('quote insert failed:', error?.message);
    return Response.json({ error: 'db_error' }, { status: 500 });
  }

  // إشعار بأفضل جهد: يُ await قبل إنهاء الرد، وفشله لا يؤثر على رد 201 ولا على الإنشاء.
  try { await notifyNewQuote({ id: data[0].id, buyer_name: name, buyer_phone: phone, country, city, section, product, quantity, unit, notes: notes || null }); } catch { /* يُسجّل الخطأ داخل _notify.ts ولا يُوقِف الرد */ }

  return Response.json({ id: data[0].id }, { status: 201 });
}