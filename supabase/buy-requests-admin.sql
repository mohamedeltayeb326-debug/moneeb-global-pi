-- =====================================================================
-- MONEEB GLOBAL – طلبات شراء تُنشر من الإدارة نيابة عن مشتري خارجي
-- آمن للتشغيل أكثر من مرة. شغّله بعد supabase/buy-requests.sql في SQL Editor.
-- =====================================================================

-- إبطال إلزامية buyer_uid لأن المشتري الخارجي قد لا يملك حساب Pi.
alter table public.buy_requests
  alter column buyer_uid drop not null;

-- تمييز داخلي بين طلب مشتري مسجل وطلب نُشر من الإدارة.
alter table public.buy_requests
  add column if not exists source text not null default 'buyer'
    check (source in ('buyer', 'admin'));

-- حقول داخلية فقط لبيانات المشتري الخارجي (لا تُعرض في اللوحة العامة أبدًا).
alter table public.buy_requests
  add column if not exists buyer_label text;

alter table public.buy_requests
  add column if not exists buyer_contact text;

-- ملحوظة: GET /api/buy-requests (اللوحة العامة) يعيد فقط الأعمدة التالية ولا يعيد
-- buyer_uid ولا buyer_label ولا buyer_contact ولا source أبدًا:
-- id, product, quantity, unit, country, delivery_duration, specs, destination, status, created_at
