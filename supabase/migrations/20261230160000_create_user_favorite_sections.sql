create table if not exists public.user_favorite_sections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  section_id text not null,
  created_at timestamptz not null default now(),

  constraint user_favorite_sections_section_id_check
    check (
      section_id in (
        'section-overview',
        'section-journal',
        'section-tools',
        'section-components',
        'section-changelog'
      )
    ),

  constraint user_favorite_sections_user_section_unique
    unique (user_id, section_id)
);

create index if not exists user_favorite_sections_user_id_idx
  on public.user_favorite_sections (user_id);

alter table public.user_favorite_sections
enable row level security;

grant select, insert, delete
  on public.user_favorite_sections to authenticated;

drop policy if exists "Users can view their own favorite sections"
  on public.user_favorite_sections;

create policy "Users can view their own favorite sections"
  on public.user_favorite_sections
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own favorite sections"
  on public.user_favorite_sections;

create policy "Users can insert their own favorite sections"
  on public.user_favorite_sections
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own favorite sections"
  on public.user_favorite_sections;

create policy "Users can delete their own favorite sections"
  on public.user_favorite_sections
  for delete
  to authenticated
  using (auth.uid() = user_id);