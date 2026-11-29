-- GYO Digital Platform: initial relational schema.
-- Apply only after reviewing with GYO's authorized governance and data-protection leads.
-- This schema is a starting point, not a substitute for a security review.

create extension if not exists pgcrypto;

create type public.member_status as enum ('pending','active','inactive','suspended','rejected');
create type public.programme_status as enum ('draft','active','paused','completed','archived');
create type public.application_status as enum ('submitted','under_review','approved','rejected','withdrawn');
create type public.campaign_status as enum ('draft','pending_approval','active','completed','cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text,
  phone text,
  preferred_language text not null default 'en' check (preferred_language in ('en','bn')),
  status public.member_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.roles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  assigned_by uuid references public.profiles(id),
  assigned_at timestamptz not null default now(),
  primary key (user_id, role_id)
);

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_bn text,
  description text,
  head_user_id uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.programmes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  name_bn text,
  description text,
  description_bn text,
  category text not null default 'programme',
  status public.programme_status not null default 'draft',
  public_visible boolean not null default false,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  district text,
  institution text,
  skills text[],
  motivation text,
  status public.application_status not null default 'submitted',
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id),
  member_code text unique,
  membership_type text not null,
  status public.member_status not null default 'pending',
  joined_at date,
  expires_at date,
  created_at timestamptz not null default now()
);

create table public.campus_units (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  district text,
  coordinator_id uuid references public.profiles(id),
  status public.member_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.campaigns (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid references public.programmes(id),
  title text not null,
  title_bn text,
  description text,
  starts_on date,
  ends_on date,
  target_amount numeric(14,2),
  currency text not null default 'BDT',
  status public.campaign_status not null default 'draft',
  approved_by uuid references public.profiles(id),
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  venue text,
  starts_at timestamptz,
  ends_at timestamptz,
  capacity integer,
  status text not null default 'draft',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.finance_entries (
  id uuid primary key default gen_random_uuid(),
  entry_type text not null check (entry_type in ('income','expense')),
  category text not null,
  amount numeric(14,2) not null check (amount > 0),
  currency text not null default 'BDT',
  transaction_date date not null,
  reference_code text,
  description text,
  programme_id uuid references public.programmes(id),
  campaign_id uuid references public.campaigns(id),
  submitted_by uuid references public.profiles(id),
  approved_by uuid references public.profiles(id),
  approval_status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.project_reports (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid references public.programmes(id),
  campaign_id uuid references public.campaigns(id),
  title text not null,
  reporting_period text,
  summary text,
  beneficiary_count integer,
  attachment_path text,
  visibility text not null default 'internal',
  submitted_by uuid references public.profiles(id),
  approved_by uuid references public.profiles(id),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Sensitive Red Soldiers donor data is deliberately separated.
-- Never expose donor contact information through public SELECT policies.
create table public.red_soldier_donors (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id),
  donor_code text unique not null,
  blood_group text not null check (blood_group in ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
  district text,
  upazila text,
  availability_status text not null default 'unknown',
  consent_to_contact boolean not null default false,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.red_soldier_requests (
  id uuid primary key default gen_random_uuid(),
  request_code text unique not null,
  blood_group text not null check (blood_group in ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
  units_required integer not null check (units_required > 0),
  hospital_name text not null,
  district text not null,
  needed_by timestamptz not null,
  coordinator_id uuid references public.profiles(id),
  status text not null default 'submitted',
  verification_status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- Enable RLS. Production policies must be added before exposing any table to clients.
alter table public.profiles enable row level security;
alter table public.roles enable row level security;
alter table public.user_roles enable row level security;
alter table public.departments enable row level security;
alter table public.programmes enable row level security;
alter table public.volunteer_applications enable row level security;
alter table public.memberships enable row level security;
alter table public.campus_units enable row level security;
alter table public.campaigns enable row level security;
alter table public.events enable row level security;
alter table public.finance_entries enable row level security;
alter table public.project_reports enable row level security;
alter table public.audit_logs enable row level security;
alter table public.red_soldier_donors enable row level security;
alter table public.red_soldier_requests enable row level security;

-- Public can read only programmes explicitly marked visible.
create policy "Public can read published programmes"
on public.programmes for select
to anon, authenticated
using (public_visible = true and status = 'active');

-- NOTE: No public policy is created for donor records, financial ledgers,
-- profiles, membership records, applications, audit logs or internal reports.
-- Add role-aware policies through reviewed SQL migrations before production.
