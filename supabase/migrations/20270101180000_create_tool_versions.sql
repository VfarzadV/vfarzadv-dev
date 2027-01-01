create table if not exists public.tool_versions (
  id uuid primary key default gen_random_uuid(),
  tool_id uuid not null references public.tools(id) on delete cascade,
  version integer not null,
  html_code text not null default '',
  css_code text not null default '',
  js_code text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  changelog text not null default '',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (tool_id, version)
);

create index if not exists tool_versions_tool_status_idx
on public.tool_versions (tool_id, status, version desc);

alter table public.tool_versions enable row level security;

grant select on public.tool_versions to anon, authenticated;
grant insert, update, delete on public.tool_versions to authenticated;

drop policy if exists "public_read_published_tool_versions" on public.tool_versions;
create policy "public_read_published_tool_versions"
on public.tool_versions for select to anon, authenticated
using (status = 'published');

drop policy if exists "admin_manage_tool_versions_1f37ee27" on public.tool_versions;
create policy "admin_manage_tool_versions_1f37ee27"
on public.tool_versions for all to authenticated
using (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid)
with check (auth.uid() = '1f37ee27-2d66-4ddd-bfd8-b82db459e09c'::uuid);
