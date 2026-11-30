-- Digital Intelligence - Row Level Security (RLS) Policies
-- Principle of least privilege:
-- 1. Public visitors can only read published/approved educational content.
-- 2. Learners can only read/write their own learning records.
-- 3. Quiz answer keys (is_correct on quiz_options) are never exposed directly to clients before submission.
-- 4. Editors and Admins have scoped editorial/administrative permissions.

-- Helper function for role checks
create or replace function public.has_role(required_role text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.user_id = auth.uid()
      and ur.role = required_role
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.user_id = auth.uid()
      and ur.role in ('editor', 'admin')
  );
$$;

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.course_categories enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.flashcards enable row level security;
alter table public.flashcard_reviews enable row level security;
alter table public.enrollments enable row level security;
alter table public.learning_progress enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_options enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.threat_categories enable row level security;
alter table public.threats enable row level security;
alter table public.threat_sources enable row level security;
alter table public.news_articles enable row level security;
alter table public.glossary_terms enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.notifications enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Profiles
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id or public.has_role('admin'));
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Admins manage profiles" on public.profiles for all using (public.has_role('admin'));

-- User Roles (only admins can modify roles; users can read own role)
create policy "Users read own roles" on public.user_roles for select using (auth.uid() = user_id or public.has_role('admin'));
create policy "Admins manage roles" on public.user_roles for all using (public.has_role('admin'));

-- Public Educational Content (Courses, Categories, Lessons, Flashcards, Glossary, Achievements)
create policy "Public read course categories" on public.course_categories for select using (true);
create policy "Staff manage course categories" on public.course_categories for all using (public.is_staff());

create policy "Public read published courses" on public.courses for select using (status = 'published' or public.is_staff());
create policy "Staff manage courses" on public.courses for all using (public.is_staff());

create policy "Public read lessons of published courses" on public.lessons for select using (
  exists (select 1 from public.courses c where c.id = course_id and c.status = 'published')
  or public.is_staff()
);
create policy "Staff manage lessons" on public.lessons for all using (public.is_staff());

create policy "Public read flashcards of published courses" on public.flashcards for select using (
  exists (select 1 from public.courses c where c.id = course_id and c.status = 'published')
  or public.is_staff()
);
create policy "Staff manage flashcards" on public.flashcards for all using (public.is_staff());

create policy "Public read glossary" on public.glossary_terms for select using (true);
create policy "Staff manage glossary" on public.glossary_terms for all using (public.is_staff());

create policy "Public read achievements" on public.achievements for select using (true);
create policy "Admins manage achievements" on public.achievements for all using (public.has_role('admin'));

-- Learner-Owned Progress Tables
create policy "Users manage own flashcard reviews" on public.flashcard_reviews
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own enrollments" on public.enrollments
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own learning progress" on public.learning_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users read own quiz attempts" on public.quiz_attempts
  for select using (auth.uid() = user_id or public.has_role('admin'));
create policy "Users insert own quiz attempts" on public.quiz_attempts
  for insert with check (auth.uid() = user_id);

create policy "Users read own achievements" on public.user_achievements
  for select using (auth.uid() = user_id or public.has_role('admin'));

create policy "Users manage own notifications" on public.notifications
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Quizzes (quiz_options is_correct is protected via server-side API; staff can manage)
create policy "Public read quizzes" on public.quizzes for select using (true);
create policy "Staff manage quizzes" on public.quizzes for all using (public.is_staff());

create policy "Public read quiz questions" on public.quiz_questions for select using (true);
create policy "Staff manage quiz questions" on public.quiz_questions for all using (public.is_staff());

-- Note: Direct client select on quiz_options is restricted to staff; learners receive options without is_correct via Server Component/Route Handler.
create policy "Staff manage quiz options" on public.quiz_options for all using (public.is_staff());

-- Threat Intelligence & News
create policy "Public read threat categories" on public.threat_categories for select using (true);
create policy "Public read published threats" on public.threats for select using (is_published = true or public.is_staff());
create policy "Staff manage threats" on public.threats for all using (public.is_staff());

create policy "Public read published threat sources" on public.threat_sources for select using (
  exists (select 1 from public.threats t where t.id = threat_id and t.is_published = true)
  or public.is_staff()
);
create policy "Staff manage threat sources" on public.threat_sources for all using (public.is_staff());

create policy "Public read approved news" on public.news_articles for select using (verification_status = 'approved' or public.is_staff());
create policy "Staff manage news" on public.news_articles for all using (public.is_staff());

-- Newsletter: anyone can subscribe via server endpoint; only admins can list subscribers
create policy "Admins read newsletter subscribers" on public.newsletter_subscribers for select using (public.has_role('admin'));
create policy "Public insert newsletter" on public.newsletter_subscribers for insert with check (true);
