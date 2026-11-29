-- Schéma de départ pour la future synchronisation des comptes et contenus.
-- À exécuter uniquement après création/configuration du projet Supabase.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_language text not null default 'fr' check (preferred_language in ('fr','en','wo')),
  created_at timestamptz not null default now()
);
create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  description text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.reading_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  book_slug text not null,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  unique(user_id, book_slug)
);
create table if not exists public.book_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  book_slug text not null,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique(user_id, book_slug)
);
create table if not exists public.site_feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.reading_progress enable row level security;
alter table public.book_reviews enable row level security;
alter table public.site_feedback enable row level security;
alter table public.books enable row level security;
create policy "Profiles are self-readable" on public.profiles for select using (auth.uid()=id);
create policy "Profiles are self-updatable" on public.profiles for update using (auth.uid()=id);
create policy "Users manage own reading progress" on public.reading_progress for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "Users manage own reviews" on public.book_reviews for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "Users manage own feedback" on public.site_feedback for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "Published books are readable" on public.books for select using (published=true);
-- Ajouter des politiques d'administration basées sur un rôle vérifié côté serveur avant la mise en production.
