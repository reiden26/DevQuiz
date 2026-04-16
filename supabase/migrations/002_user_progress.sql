-- Perfil público del usuario (extiende auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  full_name text,
  avatar_url text,
  bio text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Trigger para crear perfil automáticamente al registrarse
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url, username)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url',
    split_part(new.email, '@', 1)  -- username por defecto: parte antes del @
  );
  return new;
end;
$$ language plpgsql security definer;

-- Solo crear el trigger si no existe
do $$
begin
  if not exists (
    select 1 from pg_trigger where tgname = 'on_auth_user_created'
  ) then
    create trigger on_auth_user_created
      after insert on auth.users
      for each row execute procedure public.handle_new_user();
  end if;
end $$;

-- Historial completo de quizzes jugados
create table if not exists public.quiz_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  category text not null,
  difficulty text not null,
  score integer not null default 0,
  max_possible_score integer not null,
  correct_answers integer not null,
  total_questions integer not null,
  accuracy numeric(5,2) not null,
  time_taken integer not null,        -- segundos totales
  max_streak integer not null default 0,
  answers jsonb not null default '[]', -- [{questionId, selectedIndex, correct, timeUsed, points}]
  completed boolean default true,
  created_at timestamptz default now()
);

-- Índices para quiz_sessions
create index if not exists quiz_sessions_user_id_idx on public.quiz_sessions(user_id);
create index if not exists quiz_sessions_category_idx on public.quiz_sessions(category);
create index if not exists quiz_sessions_created_at_idx on public.quiz_sessions(created_at desc);

-- Estadísticas agregadas por usuario y categoría (se actualiza con trigger)
create table if not exists public.user_category_stats (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  category text not null,
  total_quizzes integer default 0,
  total_correct integer default 0,
  total_questions integer default 0,
  best_score integer default 0,
  best_accuracy numeric(5,2) default 0,
  total_time_spent integer default 0,  -- segundos acumulados
  last_played_at timestamptz,
  unique(user_id, category)
);

-- Trigger para actualizar stats después de cada quiz
create or replace function update_user_category_stats()
returns trigger as $$
begin
  insert into public.user_category_stats
    (user_id, category, total_quizzes, total_correct, total_questions,
     best_score, best_accuracy, total_time_spent, last_played_at)
  values
    (new.user_id, new.category, 1, new.correct_answers, new.total_questions,
     new.score, new.accuracy, new.time_taken, now())
  on conflict (user_id, category) do update set
    total_quizzes = user_category_stats.total_quizzes + 1,
    total_correct = user_category_stats.total_correct + new.correct_answers,
    total_questions = user_category_stats.total_questions + new.total_questions,
    best_score = greatest(user_category_stats.best_score, new.score),
    best_accuracy = greatest(user_category_stats.best_accuracy, new.accuracy),
    total_time_spent = user_category_stats.total_time_spent + new.time_taken,
    last_played_at = now();
  return new;
end;
$$ language plpgsql security definer;

-- Solo crear el trigger si no existe
do $$
begin
  if not exists (
    select 1 from pg_trigger where tgname = 'after_quiz_session_insert'
  ) then
    create trigger after_quiz_session_insert
      after insert on public.quiz_sessions
      for each row execute procedure update_user_category_stats();
  end if;
end $$;

-- RLS policies
do $$
begin
  -- Profiles: visibles por todos, editables solo por el dueño
  if not exists (
    select 1 from pg_policies where policyname = 'Profiles are public' and tablename = 'profiles'
  ) then
    alter table public.profiles enable row level security;
    create policy "Profiles are public" on public.profiles for select using (true);
    create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
  end if;

  -- Quiz sessions: el usuario ve solo las suyas
  if not exists (
    select 1 from pg_policies where policyname = 'Users see own sessions' and tablename = 'quiz_sessions'
  ) then
    alter table public.quiz_sessions enable row level security;
    create policy "Users see own sessions" on public.quiz_sessions for select using (auth.uid() = user_id);
    create policy "Users can insert own sessions" on public.quiz_sessions for insert with check (auth.uid() = user_id);
  end if;

  -- Category stats: el usuario ve solo las suyas
  if not exists (
    select 1 from pg_policies where policyname = 'Users see own stats' and tablename = 'user_category_stats'
  ) then
    alter table public.user_category_stats enable row level security;
    create policy "Users see own stats" on public.user_category_stats for select using (auth.uid() = user_id);
  end if;
end $$;
