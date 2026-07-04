-- SweepDreams database schema (Supabase / Postgres).
-- Run in the Supabase SQL editor, or via `supabase db push` with a migration.
--
-- Security model: Row Level Security is ENABLED with NO public policies, so the
-- anon/public key cannot read or write any of these tables. The server uses the
-- service-role key (which bypasses RLS) and is the only thing that touches data.

-- Needed for gen_random_uuid().
create extension if not exists "pgcrypto";

-- --------------------------------------------------------------------------
-- subscriptions
-- --------------------------------------------------------------------------
create table if not exists public.subscriptions (
    id            uuid primary key default gen_random_uuid(),
    email         text not null unique,
    ward          text not null,
    section       text not null,
    status        text not null default 'pending'
                  check (status in ('pending', 'confirmed', 'unsubscribed')),
    -- How many days before a sweep to send the reminder (1, 2, or 3).
    reminder_days_before smallint not null default 1
                  check (reminder_days_before between 1 and 3),
    -- Staged zone change awaiting email confirmation (null when none pending).
    pending_ward  text,
    pending_section text,
    pending_days_before smallint,
    created_at    timestamptz not null default now(),
    confirmed_at  timestamptz,
    updated_at    timestamptz not null default now()
);

-- Idempotent add for databases created before reminder_days_before existed.
alter table public.subscriptions
    add column if not exists reminder_days_before smallint not null default 1;
do $$
begin
    if not exists (
        select 1 from pg_constraint where conname = 'subscriptions_reminder_days_before_check'
    ) then
        alter table public.subscriptions
            add constraint subscriptions_reminder_days_before_check
            check (reminder_days_before between 1 and 3);
    end if;
end $$;

-- Staged zone change awaiting email confirmation (see /api/subscribe). Applied
-- to ward/section/reminder_days_before when the emailed change link is clicked.
alter table public.subscriptions
    add column if not exists pending_ward text;
alter table public.subscriptions
    add column if not exists pending_section text;
alter table public.subscriptions
    add column if not exists pending_days_before smallint;

create index if not exists subscriptions_zone_idx
    on public.subscriptions (ward, section);
create index if not exists subscriptions_status_idx
    on public.subscriptions (status);

-- --------------------------------------------------------------------------
-- sweep_dates  (concrete calendar dates derived from the City schedule)
-- --------------------------------------------------------------------------
create table if not exists public.sweep_dates (
    id          bigint generated always as identity primary key,
    ward        text not null,
    section     text not null,
    sweep_date  date not null,
    unique (ward, section, sweep_date)
);

create index if not exists sweep_dates_zone_idx
    on public.sweep_dates (ward, section);
create index if not exists sweep_dates_date_idx
    on public.sweep_dates (sweep_date);

-- --------------------------------------------------------------------------
-- sent_reminders  (idempotency log so we never double-send)
-- --------------------------------------------------------------------------
create table if not exists public.sent_reminders (
    id               bigint generated always as identity primary key,
    subscription_id  uuid not null references public.subscriptions (id) on delete cascade,
    sweep_date       date not null,
    sent_at          timestamptz not null default now(),
    unique (subscription_id, sweep_date)
);

-- --------------------------------------------------------------------------
-- Lock everything down. No policies => no anon access. Service role bypasses.
-- --------------------------------------------------------------------------
alter table public.subscriptions  enable row level security;
alter table public.sweep_dates    enable row level security;
alter table public.sent_reminders enable row level security;
