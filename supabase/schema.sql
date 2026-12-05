-- Dollar Matters database. Paste this whole file into the Supabase SQL editor and run it once.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default '',
  last_name text not null default '',
  reminders jsonb not null default '{"daily": true, "weekly": true, "announcements": false}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  best_score int,
  total int,
  mastered boolean not null default false,
  viewed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table if not exists public.activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  primary key (user_id, day)
);

create table if not exists public.ratings (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  stars int not null check (stars between 1 and 5),
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- Row-level security: every person can only see and change their own rows.
alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.activity enable row level security;
alter table public.ratings enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all
  using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own activity" on public.activity;
create policy "own activity" on public.activity for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own ratings" on public.ratings;
create policy "own ratings" on public.ratings for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Create a profile automatically when someone signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, first_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'first_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Lets a signed-in person delete their own account and everything attached to it.
create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = public
as $$
  delete from auth.users where id = auth.uid();
$$;

revoke all on function public.delete_my_account() from public;
grant execute on function public.delete_my_account() to authenticated;

-- Let signed-in users reach their own rows (row-level security above limits them to their own data).
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles, public.progress, public.activity, public.ratings to authenticated;


-- Every practice answer, so we can show accuracy by category and each person's weak spots.
create table if not exists public.answers (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  q int not null,
  correct boolean not null,
  at timestamptz not null default now()
);
create index if not exists answers_user_at on public.answers (user_id, at);
alter table public.answers enable row level security;
drop policy if exists "own answers" on public.answers;
create policy "own answers" on public.answers for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update, delete on public.answers to authenticated;
