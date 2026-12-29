-- =====================================================================
-- MONEEB GLOBAL – إضافة حقول السعر إلى جدول عروض الأسعار (quotes)
-- آمن للتشغيل أكثر من مرة (IF NOT EXISTS / SET)

// تنبيه: هذا الملف مخصص لل SQL Editor في Supabase فقط.
// لا يُنفَّذ تلقائيًا أثناء البناء أو النشر.
// =====================================================================

-- price_per_unit: سعر الوحدة numberic (يجب أن يكون > 0 عند تفعيل الحالة quoted)
-- price_unit: وحدة السعر: ton | kg | piece
-- currency: العملة: USD | Pi
-- valid_until: تاريخ صلاحية العرض (date)
-- price_note: شروط السعر مثل FOB Port Sudan (اختياري)
alter table public.quotes
  add column if not exists price_per_unit numeric(20, 7);

alter table public.quotes
  add column if not exists price_unit text not null default 'piece'
    check (price_unit in ('ton', 'kg', 'piece'));

alter table public.quotes
  add column if not exists currency text not null default 'USD'
    check (currency in ('USD', 'Pi'));

alter table public.quotes
  add column if not exists valid_until date;

alter table public.quotes
  add column if not exists price_note text;

-- تحديث trigger updated_at إن كان موجودًا (يُحافظ على تحديث updated_at عند تعديل السعر)
drop trigger if exists quotes_set_updated_at on public.quotes;
create trigger quotes_set_updated_at
  before update on public.quotes
  for each row execute function public.set_updated_at();

-- ملاحظة: RLS مفعلة على الجدول والخادم يكتب بمفتاح service_role، فلا حاجة لسياسات إضافية.
-- =====================================================================
-- مراجعة سريعة من SQL Editor بعد التنفيذ:
--   select id, buyer_phone, price_per_unit, price_unit, currency, valid_until, price_note, status
--   from public.quotes order by created_at desc limit 20;
-- =====================================================================
