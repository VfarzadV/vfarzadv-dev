create table if not exists public.roadmaps (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  english_title text not null default '',
  description text not null default '',
  intro text not null default '',
  duration text not null default '',
  level text not null default '',
  foundations text[] not null default '{}',
  next_step text not null default '',
  stages jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint roadmaps_stages_is_array check (jsonb_typeof(stages) = 'array')
);

alter table public.roadmaps enable row level security;
grant select on public.roadmaps to anon, authenticated;
grant insert, update, delete on public.roadmaps to authenticated;

drop policy if exists "public_read_published_roadmaps" on public.roadmaps;
create policy "public_read_published_roadmaps"
on public.roadmaps for select to anon, authenticated
using (status = 'published');

drop policy if exists "admin_manage_roadmaps_1f37ee27" on public.roadmaps;
create policy "admin_manage_roadmaps_1f37ee27"
on public.roadmaps for all to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

create index if not exists roadmaps_status_sort_idx
on public.roadmaps (status, featured desc, sort_order asc);

create or replace function public.set_roadmaps_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists roadmaps_updated_at on public.roadmaps;
create trigger roadmaps_updated_at
before update on public.roadmaps
for each row execute function public.set_roadmaps_updated_at();
