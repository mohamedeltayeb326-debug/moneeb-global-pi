-- =====================================================================
-- pi_payments: سجل عربونات Pi (يكتب فيه الخادم فقط عبر service_role)
-- شغّله مرة واحدة في Supabase Dashboard → SQL Editor → New query
-- =====================================================================

create table if not exists public.pi_payments (
  id            uuid primary key default gen_random_uuid(),
  payment_id    text not null unique,                 -- معرّف الدفعة من Pi (identifier)
  status        text not null default 'pending'
                check (status in ('pending', 'approved', 'completed', 'cancelled')),
  pi_uid        text,                                 -- معرّف مستخدم Pi
  pi_username   text,
  amount        numeric(20, 7),                       -- المبلغ بوحدة Pi
  memo          text,
  product       text,                                 -- مفتاح المنتج، مثال: white-sesame
  txid          text,                                 -- معرّف المعاملة على البلوكشين بعد الإتمام
  approved_at   timestamptz,
  completed_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists pi_payments_status_idx on public.pi_payments (status, created_at desc);
create index if not exists pi_payments_uid_idx    on public.pi_payments (pi_uid);

-- تحديث updated_at تلقائياً
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists pi_payments_set_updated_at on public.pi_payments;
create trigger pi_payments_set_updated_at
  before update on public.pi_payments
  for each row execute function public.set_updated_at();

-- الأمان: تفعيل RLS بدون أي سياسة = لا قراءة ولا كتابة لمفتاح anon أو للمستخدمين.
-- الخادم فقط (SUPABASE_SERVICE_ROLE_KEY) يتجاوز RLS ويسجّل الدفعات.
alter table public.pi_payments enable row level security;
revoke all on public.pi_payments from anon, authenticated;

-- أمثلة للمراجعة من SQL Editor:
--   select payment_id, status, pi_username, amount, product, txid, created_at
--   from public.pi_payments order by created_at desc limit 50;
