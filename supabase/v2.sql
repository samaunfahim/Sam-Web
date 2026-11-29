-- Apply after schema.sql. Admin allowlist managed only by project owner.
create table public.admin_allowlist(user_id uuid primary key references auth.users(id));
alter table public.admin_allowlist enable row level security;
create function public.is_gyo_admin() returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.admin_allowlist where user_id=auth.uid()) $$;
revoke all on function public.is_gyo_admin() from public;
grant execute on function public.is_gyo_admin() to authenticated;
create table public.intake(id uuid primary key default gen_random_uuid(),full_name text not null,email text not null,phone text not null,programme text not null,district text,status text not null default 'pending' check(status in ('pending','approved','rejected')),created_at timestamptz default now());
alter table public.intake enable row level security;
create policy intake_admin_read on public.intake for select to authenticated using(public.is_gyo_admin());
create policy intake_admin_update on public.intake for update to authenticated using(public.is_gyo_admin()) with check(public.is_gyo_admin());
create table public.legacy_records(source text not null,sheet text not null,row_number integer not null,payload jsonb not null,primary key(source,sheet,row_number));
alter table public.legacy_records enable row level security;
-- No client access to raw legacy records; project owner reviews and reconciles privately.
