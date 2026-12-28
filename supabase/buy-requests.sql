-- =====================================================================
-- MONEEB GLOBAL – لوحة طلبات الشراء (المشتري ينشر، المورد يعرض، الإدارة تراجع)
-- آمن للتشغيل أكثر من مرة. شغّله بعد schema.sql و listings.sql في SQL Editor.
-- كل الجداول مغلقة أمام الزوار (RLS بلا سياسات)؛ الخادم وحده يصل إليها بمفتاح service_role.
-- =====================================================================

-- ---------- buy_requests: طلبات الشراء العامة (ينشرها المشتري، مخفي الاسم والهاتف عن العامة) ----------
create table if not exists public.buy_requests (
  id                uuid primary key default gen_random_uuid(),
  buyer_uid         text not null references public.accounts (pi_uid) on delete cascade,
  product           text not null,
  quantity          numeric(14, 3) not null check (quantity > 0),
  unit              text not null default 'ton' check (unit in ('ton', 'kg')),
  country           text not null,
  delivery_duration text not null,
  specs             text,
  destination       text,
  status            text not null default 'pending'
                    check (status in ('pending', 'approved', 'rejected', 'closed')),
  rejection_reason  text,
  reviewed_by       text,
  reviewed_at       timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists buy_requests_status_idx   on public.buy_requests (status, created_at desc);
create index if not exists buy_requests_buyer_idx    on public.buy_requests (buyer_uid, created_at desc);
create index if not exists buy_requests_product_idx  on public.buy_requests (product);

drop trigger if exists buy_requests_set_updated_at on public.buy_requests;
create trigger buy_requests_set_updated_at
  before update on public.buy_requests
  for each row execute function public.set_updated_at();

alter table public.buy_requests enable row level security;
revoke all on public.buy_requests from anon, authenticated;

-- ---------- buy_offers: عروض الموردين على طلبات الشراء (تصل الإدارة أولاً) ----------
-- الإجمالي = price_pi_per_unit × quantity_offered، يُحسب في منطق العرض (لا يُخزّن عمود إجمالي منفصل)
create table if not exists public.buy_offers (
  id                uuid primary key default gen_random_uuid(),
  buy_request_id    uuid not null references public.buy_requests (id) on delete cascade,
  supplier_uid      text not null references public.accounts (pi_uid) on delete cascade,
  price_pi_per_unit numeric(20, 7) not null check (price_pi_per_unit > 0),
  quantity_offered  numeric(14, 3) not null check (quantity_offered > 0),
  notes             text,
  status            text not null default 'pending'
                    check (status in ('pending', 'accepted', 'rejected', 'withdrawn')),
  reviewed_by       text,
  reviewed_at       timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists buy_offers_request_idx   on public.buy_offers (buy_request_id, created_at desc);
create index if not exists buy_offers_supplier_idx  on public.buy_offers (supplier_uid, created_at desc);
create index if not exists buy_offers_status_idx    on public.buy_offers (status, created_at desc);
create unique index if not exists buy_offers_one_active_per_supplier_idx
  on public.buy_offers (buy_request_id, supplier_uid)
  where status in ('pending', 'accepted');

drop trigger if exists buy_offers_set_updated_at on public.buy_offers;
create trigger buy_offers_set_updated_at
  before update on public.buy_offers
  for each row execute function public.set_updated_at();

alter table public.buy_offers enable row level security;
revoke all on public.buy_offers from anon, authenticated;

-- ---------- ملاحظات ----------
-- buy_requests.status: pending = قيد المراجعة، approved = منشور في اللوحة العامة، rejected = مرفوض، closed = مغلق.
-- buy_offers.status: pending = وصل الإدارة أولاً، accepted = قبلته الإدارة (يطلب الطلب يبقى مفتوحاً)، rejected = مرفوض، withdrawn = سحب المورد عرضه.
-- اللوحة العامة (GET /api/buy-requests) تعيد فقط الطلبات approved ولا تعيد buyer_uid أبداً.
-- قيود GET العروض (منطقية في مسارات API، لا في RLS لأن الخادم يستخدم service_role):
--   • المورد يرى عروضه فقط (ب supplier_uid).
--   • المشتري يرى العروض المقبولة فقط على طلباته الخاصة.
--   • الإدارة ترى الكل.
