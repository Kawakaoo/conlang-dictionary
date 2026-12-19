-- ============================================================================
-- Liquid Glass Conlang Dictionary — Supabase PostgreSQL Schema & RLS Setup
-- Run in Supabase Dashboard > SQL Editor
-- ============================================================================

create extension if not exists pg_trgm;
create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Tables
-- ----------------------------------------------------------------------------

create table if not exists public.dictionary_settings (
  id integer primary key check (id = 1),
  dictionary_title text not null default 'Velarion Lexicon',
  dictionary_subtitle text not null default 'A Constructed Language Reference',
  is_public boolean not null default true,
  updated_at timestamptz not null default now()
);

insert into public.dictionary_settings (id, dictionary_title, dictionary_subtitle, is_public)
values (1, 'Velarion Lexicon', 'A Constructed Language Reference', true)
on conflict (id) do nothing;

create table if not exists public.dictionary_members (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users (id) on delete cascade,
  email text not null unique,
  role text not null check (role in ('owner', 'editor', 'viewer')),
  status text not null default 'active' check (status in ('active', 'invited', 'revoked')),
  invited_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.entries (
  id uuid primary key default gen_random_uuid(),
  headword text not null,
  pos text not null,
  ipa text not null default '',
  phonemic text not null default '',
  phonetic text not null default '',
  short_gloss text not null default '',
  gender text not null default '',
  grammatical_notes text not null default '',
  morphology text not null default '',
  roots_affixes text[] not null default '{}',
  etymology text not null default '',
  derivations text[] not null default '{}',
  senses jsonb not null default '[]'::jsonb,
  inflections jsonb not null default '[]'::jsonb,
  synonyms text[] not null default '{}',
  antonyms text[] not null default '{}',
  related text[] not null default '{}',
  tags text[] not null default '{}',
  dialect text not null default '',
  usage_notes text not null default '',
  linguistic_notes text not null default '',
  is_published boolean not null default true,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  fts tsvector generated always as (
    setweight(to_tsvector('simple', coalesce(headword, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(ipa, '') || ' ' || coalesce(short_gloss, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(etymology, '') || ' ' || coalesce(usage_notes, '')), 'C')
  ) stored
);

-- Trigram & Full-Text Search Indexes
create index if not exists idx_entries_headword_trgm
  on public.entries using gin (headword gin_trgm_ops);
create index if not exists idx_entries_fts
  on public.entries using gin (fts);
create index if not exists idx_entries_pos
  on public.entries (pos);

-- Optional: Accent-sensitive ICU collation example for sorting diacritics
-- create collation if not exists public.conlang_diacritic (
--   provider = icu,
--   deterministic = false,
--   locale = 'en-u-ks-level2'
-- );

-- ----------------------------------------------------------------------------
-- 2. Unicode NFC Normalization & Updated-At Triggers
-- ----------------------------------------------------------------------------

create or replace function public.entries_normalize_and_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.headword := pg_catalog.normalize(new.headword, NFC);
  new.ipa := pg_catalog.normalize(coalesce(new.ipa, ''), NFC);
  new.phonemic := pg_catalog.normalize(coalesce(new.phonemic, ''), NFC);
  new.phonetic := pg_catalog.normalize(coalesce(new.phonetic, ''), NFC);
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_entries_normalize on public.entries;
create trigger trg_entries_normalize
  before insert or update on public.entries
  for each row execute function public.entries_normalize_and_touch();

-- Link invited collaborator records automatically when auth user signs up
create or replace function public.link_member_on_auth_signup()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.dictionary_members
  set user_id = new.id,
      status = 'active',
      updated_at = now()
  where lower(email) = lower(new.email)
    and user_id is null;
  return new;
end;
$$;

drop trigger if exists trg_link_member_on_signup on auth.users;
create trigger trg_link_member_on_signup
  after insert on auth.users
  for each row execute function public.link_member_on_auth_signup();

-- ----------------------------------------------------------------------------
-- 3. Hardened SECURITY DEFINER Role Helper Functions
-- ----------------------------------------------------------------------------

create or replace function public.has_dictionary_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.dictionary_members m
    where m.user_id = (select auth.uid())
      and m.status = 'active'
      and m.role = any (allowed_roles)
  );
$$;

create or replace function public.is_dictionary_public()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select s.is_public from public.dictionary_settings s where s.id = 1),
    true
  );
$$;

revoke execute on function public.has_dictionary_role(text[]) from public;
grant execute on function public.has_dictionary_role(text[]) to anon, authenticated;

revoke execute on function public.is_dictionary_public() from public;
grant execute on function public.is_dictionary_public() to anon, authenticated;

-- ----------------------------------------------------------------------------
-- 4. Row Level Security & Least-Privilege Grants
-- ----------------------------------------------------------------------------

alter table public.dictionary_settings enable row level security;
alter table public.dictionary_members enable row level security;
alter table public.entries enable row level security;

-- Revoke default grants first
revoke all on table public.dictionary_settings from anon, authenticated;
revoke all on table public.dictionary_members from anon, authenticated;
revoke all on table public.entries from anon, authenticated;

-- Grant only required operations
grant select on table public.dictionary_settings to anon, authenticated;
grant update on table public.dictionary_settings to authenticated;

grant select, insert, update, delete on table public.dictionary_members to authenticated;

grant select on table public.entries to anon, authenticated;
grant insert, update, delete on table public.entries to authenticated;

-- Policies: dictionary_settings
drop policy if exists "Settings readable by all" on public.dictionary_settings;
create policy "Settings readable by all"
  on public.dictionary_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Owner updates settings" on public.dictionary_settings;
create policy "Owner updates settings"
  on public.dictionary_settings
  for update
  to authenticated
  using (public.has_dictionary_role(array['owner']))
  with check (public.has_dictionary_role(array['owner']));

-- Policies: dictionary_members
drop policy if exists "Members read own row or studio reads all" on public.dictionary_members;
create policy "Members read own row or studio reads all"
  on public.dictionary_members
  for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or public.has_dictionary_role(array['owner', 'editor', 'viewer'])
  );

drop policy if exists "Owner manages members" on public.dictionary_members;
create policy "Owner manages members"
  on public.dictionary_members
  for all
  to authenticated
  using (public.has_dictionary_role(array['owner']))
  with check (public.has_dictionary_role(array['owner']));

-- Policies: entries
drop policy if exists "Public or member reads entries" on public.entries;
create policy "Public or member reads entries"
  on public.entries
  for select
  to anon, authenticated
  using (
    (is_published = true and public.is_dictionary_public())
    or public.has_dictionary_role(array['owner', 'editor', 'viewer'])
  );

drop policy if exists "Owner and editors insert entries" on public.entries;
create policy "Owner and editors insert entries"
  on public.entries
  for insert
  to authenticated
  with check (public.has_dictionary_role(array['owner', 'editor']));

drop policy if exists "Owner and editors update entries" on public.entries;
create policy "Owner and editors update entries"
  on public.entries
  for update
  to authenticated
  using (public.has_dictionary_role(array['owner', 'editor']))
  with check (public.has_dictionary_role(array['owner', 'editor']));

drop policy if exists "Owner and editors delete entries" on public.entries;
create policy "Owner and editors delete entries"
  on public.entries
  for delete
  to authenticated
  using (public.has_dictionary_role(array['owner', 'editor']));

-- ----------------------------------------------------------------------------
-- 5. Initial Owner Bootstrap (RUN AFTER creating your user in Supabase Auth)
-- Replace the email below with YOUR owner email address and execute once:
-- ----------------------------------------------------------------------------
-- insert into public.dictionary_members (user_id, email, role, status)
-- select id, email, 'owner', 'active'
-- from auth.users
-- where lower(email) = lower('YOUR_OWNER_EMAIL@example.com')
-- on conflict (email) do update
-- set role = 'owner', status = 'active', user_id = excluded.user_id;
