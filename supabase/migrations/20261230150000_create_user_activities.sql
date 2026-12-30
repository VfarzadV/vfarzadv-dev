create table if not exists public.user_activities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  action text not null,
  item_type text not null,
  item_slug text not null,
  created_at timestamptz not null default now(),

  constraint user_activities_action_check
    check (action in ('favorite_added', 'favorite_removed')),

  constraint user_activities_item_type_check
    check (item_type in ('article', 'project', 'component', 'tool')),

  constraint user_activities_item_slug_length
    check (char_length(item_slug) between 1 and 180)
);

create index if not exists user_activities_user_created_at_idx
on public.user_activities (user_id, created_at desc);

alter table public.user_activities enable row level security;

grant select, insert on public.user_activities to authenticated;

drop policy if exists "Users can view their own activities"
on public.user_activities;

create policy "Users can view their own activities"
on public.user_activities
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own activities"
on public.user_activities;

create policy "Users can insert their own activities"
on public.user_activities
for insert
to authenticated
with check (auth.uid() = user_id);