-- =====================================================================
-- MONEEB GLOBAL – وحدة الحسابات (مشترون / موردون) وسجل المراجعة
-- آمن للتشغيل أكثر من مرة. شغّله بعد schema.sql في SQL Editor.
-- كل الجداول مغلقة أمام الزوار (RLS بلا سياسات)؛ الخادم وحده يصل إليها بمفتاح service_role.
-- المسؤول لا يُخزَّن هنا: يُحدَّد بمتغير البيئة ADMIN_PI_USERNAMES في الخادم.
-- =====================================================================

create table if not exists public.accounts (
  pi_uid                text primary key,
  pi_username           text not null,
  role                  text not null check (role in ('buyer', 'supplier')),
  display_name          text not null,
  company_name          text,
  country               text not null,
  city                  text,
  phone                 text not null,
  email                 text,
  business_type         text,
  crops                 text[] not null default '{}',
  regions               text,
  about                 text,
  -- التوثيق: شيئان منفصلان يضعهما المسؤول فقط
  identity_verified_at  timestamptz,
  identity_verified_by  text,
  quality_verified_at   timestamptz,
  quality_verified_by   text,
  quality_ref           text,                      -- رقم مرجع تقرير الفحص
  suspended             boolean not null default false,
  admin_notes           text,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  -- قيود على مستوى قاعدة البيانات: لا شارة جودة بدون توثيق هوية ومرجع فحص
  constraint quality_needs_identity check (quality_verified_at is null or identity_verified_at is not null),
  constraint quality_needs_ref check (quality_verified_at is null or (quality_ref is not null and length(trim(quality_ref)) >= 3))
);

create index if not exists accounts_role_idx     on public.accounts (role, created_at desc);
create index if not exists accounts_identity_idx on public.accounts (identity_verified_at);

drop trigger if exists accounts_set_updated_at on public.accounts;
create trigger accounts_set_updated_at
  before update on public.accounts
  for each row execute function public.set_updated_at();

alter table public.accounts enable row level security;
revoke all on public.accounts from anon, authenticated;

-- سجل مراجعة لكل إجراء إداري
create table if not exists public.audit_log (
  id              uuid primary key default gen_random_uuid(),
  actor_uid       text,
  actor_username  text,
  action          text not null,
  target_uid      text,
  details         jsonb,
  created_at      timestamptz not null default now()
);

create index if not exists audit_log_created_idx on public.audit_log (created_at desc);
create index if not exists audit_log_target_idx  on public.audit_log (target_uid);

alter table public.audit_log enable row level security;
revoke all on public.audit_log from anon, authenticated;
