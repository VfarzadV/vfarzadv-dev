begin;

create or replace function public.create_tool_version(
  p_tool_id uuid,
  p_html_code text,
  p_css_code text,
  p_js_code text,
  p_changelog text,
  p_created_by uuid
)
returns table (id uuid, version integer)
language plpgsql
set search_path = public, pg_temp
as $$
declare
  v_next_version integer;
  v_version_id uuid;
begin
  perform 1
  from public.tools
  where tools.id = p_tool_id
  for update;

  if not found then
    raise exception 'tool not found';
  end if;

  select coalesce(max(tool_versions.version), 0) + 1
  into v_next_version
  from public.tool_versions
  where tool_versions.tool_id = p_tool_id;

  insert into public.tool_versions (
    tool_id,
    version,
    html_code,
    css_code,
    js_code,
    changelog,
    status,
    created_by
  )
  values (
    p_tool_id,
    v_next_version,
    p_html_code,
    p_css_code,
    p_js_code,
    coalesce(p_changelog, ''),
    'draft',
    p_created_by
  )
  returning tool_versions.id into v_version_id;

  return query select v_version_id, v_next_version;
end;
$$;

revoke all on function public.create_tool_version(uuid, text, text, text, text, uuid) from public;
revoke all on function public.create_tool_version(uuid, text, text, text, text, uuid) from anon;
grant execute on function public.create_tool_version(uuid, text, text, text, text, uuid) to authenticated;

commit;
