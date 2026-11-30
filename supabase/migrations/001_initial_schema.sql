-- Digital Intelligence - Initial PostgreSQL Schema for Supabase
-- Includes UUID primary keys, timestamps, foreign keys, constraints, and indexes.

create extension if not exists "pgcrypto";

-- 1. Profiles & Roles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  avatar_url text,
  xp integer not null default 0 check (xp >= 0),
  level integer not null default 1 check (level >= 1),
  streak_days integer not null default 0 check (streak_days >= 0),
  last_active_date date,
  is_suspended boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('learner', 'editor', 'admin')),
  assigned_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

-- 2. Course Categories, Courses, Lessons
create table if not exists public.course_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  category_id uuid not null references public.course_categories(id) on delete restrict,
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  estimated_minutes integer not null default 45 check (estimated_minutes > 0),
  thumbnail_accent text not null default 'from-blue-600 to-cyan-500',
  icon_name text not null default 'Shield',
  learning_objectives jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  slug text not null,
  title text not null,
  summary text not null,
  content text not null,
  practical_example text not null default '',
  protective_takeaway text not null default '',
  order_index integer not null default 0,
  estimated_minutes integer not null default 10 check (estimated_minutes > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (course_id, slug)
);

-- 3. Flashcards & Reviews
create table if not exists public.flashcards (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  question text not null,
  answer text not null,
  practical_example text not null default '',
  protective_recommendation text not null default '',
  icon_name text not null default 'Sparkles',
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.flashcard_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  flashcard_id uuid not null references public.flashcards(id) on delete cascade,
  status text not null check (status in ('understood', 'review_again')),
  review_count integer not null default 1,
  last_reviewed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, flashcard_id)
);

-- 4. Enrollments & Learning Progress
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  completed_at timestamptz,
  last_lesson_id uuid references public.lessons(id) on delete set null,
  unique (user_id, course_id)
);

create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

-- 5. Quizzes, Questions, Options & Attempts
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null unique references public.courses(id) on delete cascade,
  title text not null,
  description text not null default '',
  time_limit_seconds integer not null default 300 check (time_limit_seconds > 0),
  passing_score_percent integer not null default 70 check (passing_score_percent between 1 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  prompt text not null,
  explanation text not null,
  order_index integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.quiz_questions(id) on delete cascade,
  label text not null,
  is_correct boolean not null default false,
  order_index integer not null default 0
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  score_percent integer not null check (score_percent between 0 and 100),
  correct_count integer not null default 0,
  total_count integer not null default 0,
  answers jsonb not null default '{}'::jsonb,
  completed_at timestamptz not null default now()
);

-- 6. Threat Intelligence
create table if not exists public.threat_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default ''
);

create table if not exists public.threats (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category_id uuid references public.threat_categories(id) on delete set null,
  category_name text not null,
  severity text not null check (severity in ('Critical', 'High', 'Medium', 'Low', 'Informational')),
  verification_status text not null default 'unverified' check (verification_status in ('verified', 'developing', 'unverified')),
  summary text not null,
  description text not null,
  date_reported timestamptz not null default now(),
  date_verified timestamptz,
  affected_target text not null default '',
  potential_impact text not null default '',
  warning_signs jsonb not null default '[]'::jsonb,
  protective_measures jsonb not null default '[]'::jsonb,
  related_course_slugs jsonb not null default '[]'::jsonb,
  is_published boolean not null default false,
  is_demonstration boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.threat_sources (
  id uuid primary key default gen_random_uuid(),
  threat_id uuid not null references public.threats(id) on delete cascade,
  source_name text not null,
  source_url text not null,
  published_at timestamptz not null default now()
);

-- 7. News Articles (Intelligence Ingestion + Editorial Verification)
create table if not exists public.news_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  headline text not null,
  summary text not null,
  content text not null,
  source_name text not null,
  source_url text not null,
  source_hash text not null unique,
  category text not null default 'Advisory',
  published_at timestamptz not null,
  retrieved_at timestamptz not null default now(),
  verification_status text not null default 'pending' check (verification_status in ('pending', 'approved', 'rejected')),
  reviewed_by uuid references public.profiles(id) on delete set null,
  is_demonstration boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Glossary Terms
create table if not exists public.glossary_terms (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  term text not null,
  simple_definition text not null,
  detailed_explanation text not null,
  practical_example text not null,
  related_terms jsonb not null default '[]'::jsonb,
  related_course_slugs jsonb not null default '[]'::jsonb,
  category text not null default 'General',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Gamification, Notifications, Newsletter
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null,
  icon_name text not null default 'Award',
  xp_reward integer not null default 50,
  criteria text not null
);

create table if not exists public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  earned_at timestamptz not null default now(),
  unique (user_id, achievement_id)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  subscribed_at timestamptz not null default now(),
  is_active boolean not null default true
);

-- Indexes for query performance
create index if not exists idx_courses_status on public.courses(status);
create index if not exists idx_lessons_course_order on public.lessons(course_id, order_index);
create index if not exists idx_flashcards_course_order on public.flashcards(course_id, order_index);
create index if not exists idx_flashcard_reviews_user on public.flashcard_reviews(user_id);
create index if not exists idx_learning_progress_user_course on public.learning_progress(user_id, course_id);
create index if not exists idx_quiz_attempts_user on public.quiz_attempts(user_id);
create index if not exists idx_threats_published_severity on public.threats(is_published, severity, date_reported desc);
create index if not exists idx_news_status_published on public.news_articles(verification_status, published_at desc);

-- Updated-at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated on public.profiles;
create trigger trg_profiles_updated before update on public.profiles for each row execute function public.set_updated_at();
drop trigger if exists trg_courses_updated on public.courses;
create trigger trg_courses_updated before update on public.courses for each row execute function public.set_updated_at();
drop trigger if exists trg_lessons_updated on public.lessons;
create trigger trg_lessons_updated before update on public.lessons for each row execute function public.set_updated_at();
drop trigger if exists trg_flashcards_updated on public.flashcards;
create trigger trg_flashcards_updated before update on public.flashcards for each row execute function public.set_updated_at();
drop trigger if exists trg_threats_updated on public.threats;
create trigger trg_threats_updated before update on public.threats for each row execute function public.set_updated_at();
drop trigger if exists trg_news_updated on public.news_articles;
create trigger trg_news_updated before update on public.news_articles for each row execute function public.set_updated_at();

-- Auto-create profile and default learner role on auth.users signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do nothing;

  insert into public.user_roles (user_id, role)
  values (new.id, 'learner')
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
