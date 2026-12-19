-- Applied to Supabase project zscimkcxctrmnfxhzjri (xane-web) on 2026-12-17.
-- Admins: people allowed into /admin. Rows are added by hand from the dashboard.
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create schema if not exists private;
grant usage on schema private to authenticated;

create or replace function private.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

create policy "admins read admins" on public.admins
  for select to authenticated using ((select private.is_admin()));

-- Leads from every form on both sites.
create type public.lead_site as enum ('media', 'experiences');
create type public.lead_type as enum ('quote', 'partner', 'contact');
create type public.lead_status as enum ('new', 'contacted', 'quoted', 'won', 'lost', 'spam');

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  site public.lead_site not null,
  type public.lead_type not null,
  name text not null check (char_length(name) between 1 and 120),
  phone text check (char_length(phone) <= 40),
  email text check (char_length(email) <= 200),
  business text check (char_length(business) <= 200),
  property_type text check (char_length(property_type) <= 80),
  size text check (char_length(size) <= 80),
  services text[] not null default '{}',
  timeline text check (char_length(timeline) <= 80),
  message text check (char_length(message) <= 4000),
  source_page text check (char_length(source_page) <= 300),
  utm jsonb not null default '{}',
  status public.lead_status not null default 'new',
  notes text,
  constraint contact_given check (phone is not null or email is not null)
);
alter table public.leads enable row level security;
create index leads_created_at_idx on public.leads (created_at desc);
create index leads_status_idx on public.leads (status);

-- The public may only add a lead, never read or change one.
create policy "anyone can submit a lead" on public.leads
  for insert to anon, authenticated with check (status = 'new' and notes is null);
create policy "admins read leads" on public.leads
  for select to authenticated using ((select private.is_admin()));
create policy "admins update leads" on public.leads
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admins delete leads" on public.leads
  for delete to authenticated using ((select private.is_admin()));

-- 2026-12-20: quote form fields
alter table public.leads
  add column budget text check (char_length(budget) <= 80),
  add column website text check (char_length(website) <= 300);
