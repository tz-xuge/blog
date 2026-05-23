create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_slug text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null check (char_length(trim(content)) between 2 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists comments_post_slug_created_at_idx
  on public.comments (post_slug, created_at desc);

alter table public.comments enable row level security;

drop policy if exists "Comments are publicly readable" on public.comments;
create policy "Comments are publicly readable"
  on public.comments
  for select
  using (true);

drop policy if exists "Authenticated users can create comments" on public.comments;
create policy "Authenticated users can create comments"
  on public.comments
  for insert
  to authenticated
  with check (auth.uid() = user_id);
