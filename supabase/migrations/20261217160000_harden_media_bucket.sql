insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'media',
  'media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
)
on conflict (id) do update
set name = excluded.name,
    public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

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
