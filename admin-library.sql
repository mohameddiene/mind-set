-- =====================================================================
-- Mind-Set — Administration de la bibliothèque (livres en PDF)
-- À exécuter UNE FOIS dans Supabase : « SQL Editor » (Éditeur SQL) > « New query » > coller > « Run ».
-- Le script peut être relancé sans danger.
-- =====================================================================

-- 1) Liste des administrateurs (par adresse email). Personne ne peut lire cette table depuis le navigateur.
create table if not exists public.admin_emails (
  email text primary key
);
alter table public.admin_emails enable row level security;   -- aucune politique = aucun accès direct

-- >>> REMPLACE la ligne ci-dessous par TON adresse email d'administrateur (celle que tu utilises pour te connecter) <<<
insert into public.admin_emails (email) values (lower('METS-TON-EMAIL-ICI@exemple.com')) on conflict do nothing;

-- 2) Fonction de vérification d'admin, exécutée côté serveur : email dans la liste ET email confirmé.
create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.admin_emails a
    join auth.users u on lower(u.email) = a.email
    where u.id = auth.uid() and u.email_confirmed_at is not null
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 3) Table des livres ajoutés par PDF
create table if not exists public.library_books (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 120),
  author text not null default 'Mind-Set' check (char_length(author) <= 80),
  category text not null default 'Bibliothèque' check (char_length(category) <= 60),
  description text not null default '' check (char_length(description) <= 1000),
  pdf_path text not null check (pdf_path like 'pdf/%'),
  cover_path text check (cover_path is null or cover_path like 'covers/%'),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);
create index if not exists library_books_published_idx on public.library_books (published, created_at desc);
alter table public.library_books enable row level security;

drop policy if exists library_read on public.library_books;
create policy library_read on public.library_books for select to anon, authenticated
  using (published = true or public.is_admin());

drop policy if exists library_admin_insert on public.library_books;
create policy library_admin_insert on public.library_books for insert to authenticated
  with check (public.is_admin());

drop policy if exists library_admin_update on public.library_books;
create policy library_admin_update on public.library_books for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists library_admin_delete on public.library_books;
create policy library_admin_delete on public.library_books for delete to authenticated
  using (public.is_admin());

-- 4) Stockage des fichiers (PDF et couvertures) : lecture publique, écriture réservée aux admins
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('library', 'library', true, 52428800,
        array['application/pdf','image/png','image/jpeg','image/webp'])
on conflict (id) do update
  set file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists library_files_read on storage.objects;
create policy library_files_read on storage.objects for select to anon, authenticated
  using (bucket_id = 'library');

drop policy if exists library_files_insert on storage.objects;
create policy library_files_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'library' and public.is_admin());

drop policy if exists library_files_update on storage.objects;
create policy library_files_update on storage.objects for update to authenticated
  using (bucket_id = 'library' and public.is_admin()) with check (bucket_id = 'library' and public.is_admin());

drop policy if exists library_files_delete on storage.objects;
create policy library_files_delete on storage.objects for delete to authenticated
  using (bucket_id = 'library' and public.is_admin());
