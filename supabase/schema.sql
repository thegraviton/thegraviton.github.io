-- GRAVITON · Supabase schema
-- Paste into Supabase → SQL Editor → Run. Safe to re-run.

-- ── Daily results (one per player per mission) ──────────────────────────────
create table if not exists public.scores (
  id          bigserial primary key,
  puzzle_no   int  not null check (puzzle_no > 0),
  puzzle_key  text not null check (char_length(puzzle_key) <= 40),
  player_id   uuid not null,                       -- anonymous id stored in the browser
  user_id     uuid references auth.users(id) on delete set null,
  score       int  not null check (score between 0 and 100),
  fuel_used   int  not null check (fuel_used between 0 and 8),
  seconds     int  not null check (seconds between 0 and 86400),
  won         boolean not null,
  eclipse     boolean not null default false,
  created_at  timestamptz not null default now(),
  unique (puzzle_no, player_id)
);
create index if not exists scores_puzzle_idx on public.scores (puzzle_no);
alter table public.scores enable row level security;

drop policy if exists "anyone can submit a score" on public.scores;
create policy "anyone can submit a score" on public.scores
  for insert to anon, authenticated with check (user_id is null or user_id = auth.uid());
-- No select policy: individual rows stay private. The curve is read through the function below.

-- Histogram for the bell curve: buckets of 5 points; bucket -1 = players who ran out of fuel.
create or replace function public.score_histogram(p_no int)
returns table(bucket int, n bigint)
language sql stable security definer set search_path = public as $$
  select case when won then least(score / 5, 19) * 5 else -1 end as bucket, count(*) as n
  from scores where puzzle_no = p_no group by 1 order by 1;
$$;
grant execute on function public.score_histogram(int) to anon, authenticated;

-- ── Pilot profiles (signed-in players) ──────────────────────────────────────
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  callsign    text not null check (char_length(callsign) between 2 and 20),
  mass        int  not null default 0 check (mass >= 0),
  data        jsonb not null default '{}'::jsonb,   -- full game progress (history, atlas, streak…)
  updated_at  timestamptz not null default now()
);
alter table public.profiles enable row level security;

drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists "create own profile" on public.profiles;
create policy "create own profile" on public.profiles for insert to authenticated with check (id = auth.uid());
drop policy if exists "update own profile" on public.profiles;
create policy "update own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Public leaderboard: only callsign and mass are exposed.
create or replace function public.top_pilots(p_limit int default 50)
returns table(callsign text, mass int)
language sql stable security definer set search_path = public as $$
  select callsign, mass from profiles order by mass desc, updated_at asc limit least(p_limit, 100);
$$;
grant execute on function public.top_pilots(int) to anon, authenticated;

-- ── Feedback ("Signal Base") ────────────────────────────────────────────────
create table if not exists public.feedback (
  id          bigserial primary key,
  player_id   uuid,
  kind        text not null check (kind in ('calibration','bug','idea','other')),
  word        text check (char_length(word) <= 40),
  puzzle_no   int,
  direction   text check (char_length(direction) <= 20),
  message     text check (char_length(message) <= 2000),
  created_at  timestamptz not null default now()
);
alter table public.feedback enable row level security;
drop policy if exists "anyone can send feedback" on public.feedback;
create policy "anyone can send feedback" on public.feedback for insert to anon, authenticated with check (true);
-- Read feedback in the Supabase dashboard (Table editor), not from the game.
