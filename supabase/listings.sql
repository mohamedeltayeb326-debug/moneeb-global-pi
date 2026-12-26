-- =====================================================================
-- MONEEB GLOBAL – قوائم المحاصيل (يعرضها المورّدون ويراجعها المسؤول)
-- آمن للتشغيل أكثر من مرة. شغّله بعد marketplace.sql.
-- =====================================================================
create table if not exists public.listings (
  id                   uuid primary key default gen_random_uuid(),
  supplier_uid         text not null references public.accounts (pi_uid) on delete cascade,
  crop                 text not null,
  title                text,
  region               text not null,
  location             text,                       -- المخزن / الميناء
  quantity             numeric(14, 3) not null check (quantity > 0),
  unit                 text not null default 'ton' check (unit in ('ton', 'kg')),
  min_order            numeric(14, 3) check (min_order > 0),
  quality_specs        text,
  moisture_purity      text,
  packaging            text,
  indicative_price_pi  numeric(20, 7) check (indicative_price_pi > 0),   -- سعر استرشادي لكل وحدة، وليس سعراً مضموناً
  description          text,
  availability         text not null default 'available' check (availability in ('available', 'limited', 'sold_out')),
  status               text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'paused')),
  reject_reason        text,
  reviewed_by          text,
  reviewed_at          timestamptz,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  constraint min_order_le_quantity check (min_order is null or min_order <= quantity)
);

create index if not exists listings_status_idx   on public.listings (status, created_at desc);
create index if not exists listings_supplier_idx on public.listings (supplier_uid, created_at desc);
create index if not exists listings_crop_idx     on public.listings (crop);

drop trigger if exists listings_set_updated_at on public.listings;
create trigger listings_set_updated_at
  before update on public.listings
  for each row execute function public.set_updated_at();

alter table public.listings enable row level security;
revoke all on public.listings from anon, authenticated;
