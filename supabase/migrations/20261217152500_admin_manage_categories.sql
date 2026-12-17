alter table public.categories enable row level security;

grant select, insert, update, delete on table public.categories to authenticated;

drop policy if exists "admin_manage_categories_1f37ee27" on public.categories;

create policy "admin_manage_categories_1f37ee27"
on public.categories
for all
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);
