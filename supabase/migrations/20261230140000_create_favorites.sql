create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_type text not null,
  item_slug text not null,
  created_at timestamptz not null default now(),

  constraint favorites_item_type_check
    check (item_type in ('article', 'project', 'component', 'tool')),

  constraint favorites_item_slug_length
    check (char_length(item_slug) between 1 and 180),

  constraint favorites_user_item_unique
    unique (user_id, item_type, item_slug)
);

create index if not exists favorites_user_created_at_idx
on public.favorites (user_id, created_at desc);

alter table public.favorites enable row level security;

grant select, insert, delete on public.favorites to authenticated;

drop policy if exists "Users can view their own favorites" on public.favorites;
create policy "Users can view their own favorites"
on public.favorites
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can add their own favorites" on public.favorites;
create policy "Users can add their own favorites"
on public.favorites
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own favorites" on public.favorites;
create policy "Users can delete their own favorites"
on public.favorites
for delete
to authenticated
using (auth.uid() = user_id);