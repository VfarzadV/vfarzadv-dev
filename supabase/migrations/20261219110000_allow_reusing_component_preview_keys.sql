do $$
declare
  preview_key_attnum smallint;
  unique_constraint record;
  unique_index record;
begin
  select attnum
  into preview_key_attnum
  from pg_attribute
  where attrelid = 'public.ui_components'::regclass
    and attname = 'preview_key'
    and not attisdropped;

  for unique_constraint in
    select conname
    from pg_constraint
    where conrelid = 'public.ui_components'::regclass
      and contype = 'u'
      and array_length(conkey, 1) = 1
      and conkey[1] = preview_key_attnum
  loop
    execute format(
      'alter table public.ui_components drop constraint %I',
      unique_constraint.conname
    );
  end loop;

  for unique_index in
    select index_class.relname
    from pg_index
    join pg_class index_class on index_class.oid = indexrelid
    join pg_namespace index_namespace on index_namespace.oid = index_class.relnamespace
    where indrelid = 'public.ui_components'::regclass
      and indisunique
      and not indisprimary
      and indnkeyatts = 1
      and indkey[0] = preview_key_attnum
      and index_namespace.nspname = 'public'
      and not exists (
        select 1
        from pg_constraint
        where conindid = indexrelid
      )
  loop
    execute format('drop index if exists public.%I', unique_index.relname);
  end loop;
end
$$;
