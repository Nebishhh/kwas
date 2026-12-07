-- Kwas: finished games + leaderboard.

create table public.games (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  player_id     integer not null,
  guesses_used  smallint not null check (guesses_used between 1 and 8),
  won           boolean not null,
  created_at    timestamptz not null default now()
);

create index games_user_id_idx on public.games (user_id);

alter table public.games enable row level security;

-- Users can insert and read only their own rows. No update/delete policies = not allowed.
create policy "games_insert_own" on public.games
  for insert to authenticated
  with check (user_id = auth.uid());

create policy "games_select_own" on public.games
  for select to authenticated
  using (user_id = auth.uid());

-- Public leaderboard. Security definer so it can aggregate every user's games
-- and read the GitHub username without exposing the games table itself.
create or replace function public.leaderboard(max_rows integer default 50)
returns table (username text, wins bigint, avg_guesses numeric)
language sql
stable
security definer
set search_path = public, auth
as $$
  select
    coalesce(u.raw_user_meta_data ->> 'user_name',
             u.raw_user_meta_data ->> 'preferred_username',
             'player') as username,
    count(*) as wins,
    round(avg(g.guesses_used)::numeric, 2) as avg_guesses
  from public.games g
  join auth.users u on u.id = g.user_id
  where g.won
  group by g.user_id, u.raw_user_meta_data
  order by wins desc, avg_guesses asc, username asc
  limit greatest(1, least(max_rows, 100));
$$;

revoke all on function public.leaderboard(integer) from public;
grant execute on function public.leaderboard(integer) to anon, authenticated;
