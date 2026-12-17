alter table public.categories enable row level security;
alter table public.tags enable row level security;
alter table public.articles enable row level security;
alter table public.article_tags enable row level security;
alter table public.ui_components enable row level security;
alter table public.component_tags enable row level security;
alter table public.projects enable row level security;
alter table public.changelogs enable row level security;
alter table public.analytics_events enable row level security;

grant select, insert, update, delete on table public.categories to authenticated;
grant select, insert, update, delete on table public.tags to authenticated;
grant select, insert, update, delete on table public.articles to authenticated;
grant select, insert, update, delete on table public.article_tags to authenticated;
grant select, insert, update, delete on table public.ui_components to authenticated;
grant select, insert, update, delete on table public.component_tags to authenticated;
grant select, insert, update, delete on table public.projects to authenticated;
grant select, insert, update, delete on table public.changelogs to authenticated;

grant select on table public.categories, public.tags to anon, authenticated;
grant select on table public.articles, public.article_tags to anon, authenticated;
grant select on table public.ui_components, public.component_tags to anon, authenticated;
grant select on table public.projects, public.changelogs to anon, authenticated;
grant insert on table public.analytics_events to anon, authenticated;
grant select on table public.analytics_events to authenticated;

drop policy if exists "admin_manage_categories_1f37ee27" on public.categories;
create policy "admin_manage_categories_1f37ee27"
on public.categories
for all
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

drop policy if exists "admin_manage_tags_1f37ee27" on public.tags;
create policy "admin_manage_tags_1f37ee27"
on public.tags
for all
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

drop policy if exists "admin_manage_articles_1f37ee27" on public.articles;
create policy "admin_manage_articles_1f37ee27"
on public.articles
for all
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

drop policy if exists "admin_manage_article_tags_1f37ee27" on public.article_tags;
create policy "admin_manage_article_tags_1f37ee27"
on public.article_tags
for all
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

drop policy if exists "admin_manage_ui_components_1f37ee27" on public.ui_components;
create policy "admin_manage_ui_components_1f37ee27"
on public.ui_components
for all
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

drop policy if exists "admin_manage_component_tags_1f37ee27" on public.component_tags;
create policy "admin_manage_component_tags_1f37ee27"
on public.component_tags
for all
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

drop policy if exists "admin_manage_projects_1f37ee27" on public.projects;
create policy "admin_manage_projects_1f37ee27"
on public.projects
for all
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

drop policy if exists "admin_manage_changelogs_1f37ee27" on public.changelogs;
create policy "admin_manage_changelogs_1f37ee27"
on public.changelogs
for all
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

drop policy if exists "admin_read_analytics_events_1f37ee27" on public.analytics_events;
create policy "admin_read_analytics_events_1f37ee27"
on public.analytics_events
for select
to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);

drop policy if exists "public_insert_analytics_events" on public.analytics_events;
create policy "public_insert_analytics_events"
on public.analytics_events
for insert
to anon, authenticated
with check (true);

drop policy if exists "public_read_categories" on public.categories;
create policy "public_read_categories"
on public.categories
for select
to anon, authenticated
using (true);

drop policy if exists "public_read_tags" on public.tags;
create policy "public_read_tags"
on public.tags
for select
to anon, authenticated
using (true);

drop policy if exists "public_read_published_articles" on public.articles;
create policy "public_read_published_articles"
on public.articles
for select
to anon, authenticated
using (status = 'published');

drop policy if exists "public_read_published_article_tags" on public.article_tags;
create policy "public_read_published_article_tags"
on public.article_tags
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.articles
    where articles.id = article_tags.article_id
      and articles.status = 'published'
  )
);

drop policy if exists "public_read_published_ui_components" on public.ui_components;
create policy "public_read_published_ui_components"
on public.ui_components
for select
to anon, authenticated
using (status = 'published');

drop policy if exists "public_read_published_component_tags" on public.component_tags;
create policy "public_read_published_component_tags"
on public.component_tags
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.ui_components
    where ui_components.id = component_tags.component_id
      and ui_components.status = 'published'
  )
);

drop policy if exists "public_read_published_projects" on public.projects;
create policy "public_read_published_projects"
on public.projects
for select
to anon, authenticated
using (status = 'published');

drop policy if exists "public_read_changelogs" on public.changelogs;
create policy "public_read_changelogs"
on public.changelogs
for select
to anon, authenticated
using (true);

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
