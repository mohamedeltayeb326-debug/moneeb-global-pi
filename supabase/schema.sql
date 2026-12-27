-- =====================================================================
-- MONEEB GLOBAL – قاعدة البيانات (آمن للتشغيل أكثر من مرة)
-- Supabase Dashboard → SQL Editor → New query → الصق الملف كله → Run
-- كل الجداول مغلقة أمام الزوار (RLS بلا سياسات)؛ الخادم وحده يقرأ ويكتب بمفتاح service_role.
-- =====================================================================

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------- orders: الطلبات المدفوعة بعملة Pi ----------
create table if not exists public.orders (
  id               uuid primary key default gen_random_uuid(),
  status           text not null default 'pending'
                   check (status in ('pending', 'paid', 'cancelled')),
  stage            smallint not null default 0 check (stage between 0 and 5),  -- مراحل الشحن الست (0 = شراء من المزرعة ... 5 = شحن دولي)
  tracking_code    text unique,                  -- يُولَّد بعد الدفع فقط
  pi_uid           text not null,
  pi_username      text,
  buyer_name       text not null,
  buyer_phone      text not null,
  country          text not null,
  city             text not null,
  product          text not null,                -- مفتاح المنتج، مثال: white-sesame
  quantity         numeric(12, 3) not null check (quantity > 0),
  unit             text not null default 'ton',
  total_pi         numeric(20, 7) not null check (total_pi > 0),   -- يُحسب في الخادم، لا يُؤخذ من المتصفح
  notes            text,
  payment_id       text unique,                  -- معرّف دفعة Pi (فريد: لا يُربط بطلبين)
  txid             text,
  carrier_tracking text,                         -- رقم تتبع شركة الشحن (تملؤه أنت لاحقاً)
  created_at       timestamptz not null default now(),
  paid_at          timestamptz,
  updated_at       timestamptz not null default now()
);

create index if not exists orders_uid_idx    on public.orders (pi_uid, created_at desc);
create index if not exists orders_status_idx on public.orders (status, created_at desc);

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

alter table public.orders enable row level security;
revoke all on public.orders from anon, authenticated;

-- ---------- pi_payments: سجل مدفوعات Pi (للتدقيق) ----------
create table if not exists public.pi_payments (
  id            uuid primary key default gen_random_uuid(),
  payment_id    text not null unique,
  status        text not null default 'pending'
                check (status in ('pending', 'approved', 'completed', 'cancelled')),
  order_id      uuid references public.orders (id) on delete set null,
  pi_uid        text,
  pi_username   text,
  amount        numeric(20, 7),
  memo          text,
  product       text,
  txid          text,
  approved_at   timestamptz,
  completed_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- إن كان الجدول موجوداً من قبل بدون order_id
alter table public.pi_payments
  add column if not exists order_id uuid references public.orders (id) on delete set null;

create index if not exists pi_payments_status_idx on public.pi_payments (status, created_at desc);
create index if not exists pi_payments_uid_idx    on public.pi_payments (pi_uid);

drop trigger if exists pi_payments_set_updated_at on public.pi_payments;
create trigger pi_payments_set_updated_at
  before update on public.pi_payments
  for each row execute function public.set_updated_at();

alter table public.pi_payments enable row level security;
revoke all on public.pi_payments from anon, authenticated;

-- ---------- quotes: طلبات عروض السعر (منتجات بلا سعر ثابت) ----------
create table if not exists public.quotes (
  id               uuid primary key default gen_random_uuid(),
  buyer_name       text not null,
  buyer_phone      text not null,
  country          text not null,
  city             text not null,
  section          text not null check (section in ('equipment', 'fertilizers', 'lands')),
  product          text not null,
  quantity         text not null,
  unit             text not null default 'piece',
  notes            text,
  status           text not null default 'pending'
                   check (status in ('pending', 'quoted', 'closed')),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists quotes_status_idx on public.quotes (status, created_at desc);

drop trigger if exists quotes_set_updated_at on public.quotes;
create trigger quotes_set_updated_at
  before update on public.quotes
  for each row execute function public.set_updated_at();

alter table public.quotes enable row level security;
revoke all on public.quotes from anon, authenticated;

-- ---------- مراجعة سريعة (من SQL Editor) ----------
--   select tracking_code, status, stage, product, quantity, total_pi, buyer_name, buyer_phone, city, created_at
--   from public.orders order by created_at desc limit 50;
--
-- لتحريك الشحنة: غيّر عمود stage (0..5) للطلب من Table Editor، ويظهر فوراً للمشتري في صفحة التتبع.
