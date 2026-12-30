import { db } from '../../pi/_db';
import { bad } from '../../pi/_lib';
import { rateLimit, clientIp } from '../../_ratelimit';

// التحقق من تطابق المرجع ورقم الهاتف لطلب عرض سعر.
// يعيد فقط الحقول الآمنة للعرض للطلبer: المنتج، الكمية، سعر الوحدة، الإجمالي المحسوب، العملة، الصلاحية، الشروط، الحالة.
// لا يعيد الاسم ولا الهاتف ولا أي بيانات تواصل أخرى. خطأ واحد عام عند عدم التطابق.
export async function POST(req: Request) {
  const rl = rateLimit(`quote-verify:${clientIp(req)}`, 10, 10 * 60_000);
  if (!rl.allowed) return bad('too_many_requests', 429);

  const d = db();
  if (!d) return bad('server_not_configured', 500);

  const b = await req.json().catch(() => ({}));
  const quoteId = typeof b.quote_id === 'string' ? b.quote_id : '';
  const phone = typeof b.phone === 'string' ? b.phone : '';
  if (!quoteId || !phone) return bad('missing_fields', 400);

  const norm = (s: string) => s.replace(/\D/g, '');
  const target = norm(phone);
  if (!target) return bad('invalid_phone', 400);

  const { data, error } = await d
    .from('quotes')
    .select('section, product, quantity, unit, price_per_unit, price_unit, currency, valid_until, price_note, status, buyer_phone')
    .eq('id', quoteId)
    .limit(1);
  if (error) return bad('db_error', 500);
  const row = data?.[0];
  if (!row) return bad('not_found', 400);

  // تطبيع الرقمين بحذف كل ما عدا الأرقام، ومقارنة آخر 9 أرقام بشرط أن يكون طول كل رقم بعد التطبيع 9 أرقام على الأقل
  const cleanDbPhone = norm(row.buyer_phone || '');
  if (cleanDbPhone.length < 9 || target.length < 9) return bad('not_found', 400);
  const tailDb = cleanDbPhone.slice(-9);
  const tailTarget = target.slice(-9);
  if (tailDb !== tailTarget) return bad('not_found', 400);

  let total: string | null = null;
  if (row.price_per_unit != null && row.quantity != null) {
    // تحويل الأرقام العربية والفارسية إلى إنجليزية، واستبدال الفاصلة العشرية بنقطة
    const normalizedQty = String(row.quantity)
      .replace(/[٠-٩]/g, (d) => (d.charCodeAt(0) - 1632).toString())
      .replace(/[۰-۹]/g, (d) => (d.charCodeAt(0) - 1776).toString())
      .replace(/٫/g, '.');

    const qtyNum = parseFloat(normalizedQty.replace(/[^\d.]/g, ''));
    const priceNum = Number(row.price_per_unit);
    if (!isNaN(qtyNum) && !isNaN(priceNum)) {
      total = (priceNum * qtyNum).toFixed(2);
    }
  }

  return Response.json({
    status: row.status,
    section: row.section,
    product: row.product,
    quantity: row.quantity,
    unit: row.unit,
    price_per_unit: row.price_per_unit,
    price_unit: row.price_unit,
    currency: row.currency,
    valid_until: row.valid_until,
    price_note: row.price_note,
    total: total != null ? total : null,
  });
}
