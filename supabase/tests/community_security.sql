begin;

do $$
begin
  if has_table_privilege('anon', 'public.content_items', 'INSERT')
     or has_table_privilege('authenticated', 'public.content_items', 'INSERT')
     or has_table_privilege('anon', 'public.album_rating_values', 'INSERT')
     or has_table_privilege('authenticated', 'public.recommendation_votes', 'INSERT') then
    raise exception 'Browser roles must not write community tables directly.';
  end if;

  if has_function_privilege('anon', 'public.community_apply(uuid,text,jsonb,uuid,jsonb,text)', 'EXECUTE')
     or has_function_privilege('authenticated', 'public.community_apply(uuid,text,jsonb,uuid,jsonb,text)', 'EXECUTE')
     or has_function_privilege('anon', 'public.admin_apply(uuid,text,jsonb)', 'EXECUTE')
     or has_function_privilege('authenticated', 'public.admin_apply(uuid,text,jsonb)', 'EXECUTE') then
    raise exception 'Trusted write functions must not be callable by browser roles.';
  end if;

  if not has_function_privilege('anon', 'public.get_recommendation_pool(integer,integer)', 'EXECUTE')
     or not has_function_privilege('authenticated', 'public.get_album_community(text)', 'EXECUTE') then
    raise exception 'Public read functions must remain available through the publishable API.';
  end if;

  if not has_function_privilege('service_role', 'public.community_apply(uuid,text,jsonb,uuid,jsonb,text)', 'EXECUTE')
     or not has_function_privilege('service_role', 'public.admin_apply(uuid,text,jsonb)', 'EXECUTE')
     or not has_function_privilege('service_role', 'public.delete_own_content_apply(uuid,uuid,uuid)', 'EXECUTE')
     or not has_function_privilege('service_role', 'public.withdraw_report_apply(uuid,uuid,uuid)', 'EXECUTE') then
    raise exception 'The Edge Functions service role must be able to execute trusted write functions.';
  end if;

  if not has_table_privilege('service_role', 'public.admin_users', 'SELECT')
     or not has_table_privilege('service_role', 'public.content_items', 'UPDATE') then
    raise exception 'The service role must be able to read the admin whitelist and moderate content.';
  end if;

  if not (select c.relrowsecurity from pg_class c join pg_namespace n on n.oid = c.relnamespace
          where n.nspname = 'public' and c.relname = 'content_items') then
    raise exception 'RLS must stay enabled on content_items.';
  end if;
end;
$$;

rollback;
