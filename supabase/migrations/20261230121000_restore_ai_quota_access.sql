-- The analytics migration revoked namespace access needed by the invoker RPC.
-- Restore name lookup only. Keep the quota table's existing owner-only RLS.
do $migration$
begin
  if exists (
    select 1 from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'private' and c.relkind in ('r','v','m','f','p')
      and c.relname <> 'ai_rate_limit_windows'
      and has_table_privilege('authenticated',c.oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE')
  ) or exists (
    select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'private' and has_function_privilege('authenticated',p.oid,'EXECUTE')
  ) then
    raise exception 'Check unexpected private grants before restoring schema usage';
  end if;

  grant usage on schema private to authenticated;
  if not has_schema_privilege('authenticated','private','usage')
    or has_schema_privilege('anon','private','usage')
    or not (select relrowsecurity from pg_class where oid='private.ai_rate_limit_windows'::regclass)
    or not has_function_privilege('authenticated','public.consume_ai_rate_limit(text)','execute')
    or has_function_privilege('anon','public.consume_ai_rate_limit(text)','execute')
  then raise exception 'Unexpected AI quota permissions';
  end if;
end
$migration$;
