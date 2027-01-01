begin;

create or replace function public.create_tool_with_initial_version(
  p_title text,
  p_slug text,
  p_subtitle text,
  p_description text,
  p_badge text,
  p_status text,
  p_sort_order integer,
  p_html_code text,
  p_css_code text,
  p_js_code text,
  p_changelog text,
  p_created_by uuid
)
returns table (id uuid, slug text)
language plpgsql
set search_path = public, pg_temp
as $$
declare
  v_tool_id uuid;
  v_tool_slug text;
begin
  if p_status not in ('draft', 'published') then
    raise exception 'invalid tool status';
  end if;

  insert into public.tools (
    title,
    slug,
    subtitle,
    description,
    badge,
    tool_key,
    status,
    sort_order
  )
  values (
    p_title,
    p_slug,
    p_subtitle,
    p_description,
    p_badge,
    'database-tool',
    p_status,
    p_sort_order
  )
  returning tools.id, tools.slug
  into v_tool_id, v_tool_slug;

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
    v_tool_id,
    1,
    p_html_code,
    p_css_code,
    p_js_code,
    coalesce(p_changelog, 'نسخه اولیه'),
    p_status,
    p_created_by
  );

  return query select v_tool_id, v_tool_slug;
end;
$$;

revoke all on function public.create_tool_with_initial_version(text, text, text, text, text, text, integer, text, text, text, text, uuid) from public;
revoke all on function public.create_tool_with_initial_version(text, text, text, text, text, text, integer, text, text, text, text, uuid) from anon;
grant execute on function public.create_tool_with_initial_version(text, text, text, text, text, text, integer, text, text, text, text, uuid) to authenticated;

commit;
