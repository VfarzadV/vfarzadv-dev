begin;

with ranked_published_versions as (
  select
    id,
    row_number() over (
      partition by tool_id
      order by version desc, created_at desc, id desc
    ) as position
  from public.tool_versions
  where status = 'published'
)
update public.tool_versions as versions
set status = 'draft'
from ranked_published_versions as ranked
where versions.id = ranked.id
  and ranked.position > 1;

create unique index if not exists tool_versions_one_published_per_tool_idx
on public.tool_versions (tool_id)
where status = 'published';

create or replace function public.publish_tool_version(p_version_id uuid)
returns uuid
language plpgsql
set search_path = public, pg_temp
as $$
declare
  v_tool_id uuid;
  v_slug text;
  v_status text;
begin
  select tool_id
  into v_tool_id
  from public.tool_versions
  where id = p_version_id;

  if not found then
    raise exception 'version not found';
  end if;

  select slug
  into v_slug
  from public.tools
  where id = v_tool_id
  for update;

  if not found then
    raise exception 'tool not found';
  end if;

  select status
  into v_status
  from public.tool_versions
  where id = p_version_id
    and tool_id = v_tool_id;

  if not found then
    raise exception 'version not found';
  end if;

  if v_status = 'published' then
    raise exception 'version already published';
  end if;

  update public.tool_versions
  set status = 'draft'
  where tool_id = v_tool_id
    and status = 'published'
    and id <> p_version_id;

  update public.tool_versions
  set status = 'published'
  where id = p_version_id
    and tool_id = v_tool_id;

  update public.tools
  set status = 'published'
  where id = v_tool_id;

  return v_tool_id;
end;
$$;

revoke all on function public.publish_tool_version(uuid) from public;
revoke all on function public.publish_tool_version(uuid) from anon;
grant execute on function public.publish_tool_version(uuid) to authenticated;

commit;
