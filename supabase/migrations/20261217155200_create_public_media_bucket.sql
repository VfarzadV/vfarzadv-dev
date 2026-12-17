insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update
set name = excluded.name,
    public = excluded.public;

drop policy if exists "admin_manage_media_1f37ee27" on storage.objects;

create policy "admin_manage_media_1f37ee27"
on storage.objects
for all
to authenticated
using (
  bucket_id = 'media'
  and auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid
)
with check (
  bucket_id = 'media'
  and auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid
);
