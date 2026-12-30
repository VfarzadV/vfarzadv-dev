
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  generated_username text;
  fallback_username text;
begin
  generated_username := lower(
    trim(coalesce(new.raw_user_meta_data ->> 'username', ''))
  );

  fallback_username := 'user_' || substring(
    replace(new.id::text, '-', '')
    from 1 for 12
  );

  if generated_username !~ '^[a-z0-9_]{3,24}$' then
    generated_username := fallback_username;
  end if;

  insert into public.profiles (
    id,
    username,
    display_name
  )
  values (
    new.id,
    generated_username,
    coalesce(new.raw_user_meta_data ->> 'display_name', '')
  );

  return new;
end;
$$;
