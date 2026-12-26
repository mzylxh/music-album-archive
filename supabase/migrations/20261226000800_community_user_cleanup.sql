create or replace function public.withdraw_report_apply(
  p_actor uuid,
  p_content_id uuid,
  p_request_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_cached jsonb;
  v_count integer := 0;
begin
  if p_actor is null or p_content_id is null or p_request_id is null then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(p_actor::text || ':' || p_request_id::text, 0));
  select response into v_cached from public.request_receipts
  where actor_id = p_actor and request_id = p_request_id;
  if found then return v_cached; end if;

  delete from public.content_reports
  where content_id = p_content_id and reporter_id = p_actor;
  get diagnostics v_count = row_count;
  v_cached := jsonb_build_object(
    'ok', true,
    'data', jsonb_build_object('contentId', p_content_id, 'withdrawn', true, 'removed', v_count),
    'requestId', p_request_id,
    'serverTime', now()
  );
  insert into public.request_receipts (actor_id, request_id, action, response)
  values (p_actor, p_request_id, 'withdraw_report', v_cached);
  return v_cached;
end;
$$;

create or replace function public.delete_own_content_apply(
  p_actor uuid,
  p_content_id uuid,
  p_request_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_cached jsonb;
  v_count integer := 0;
begin
  if p_actor is null or p_content_id is null or p_request_id is null then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(p_actor::text || ':' || p_request_id::text, 0));
  select response into v_cached from public.request_receipts
  where actor_id = p_actor and request_id = p_request_id;
  if found then return v_cached; end if;

  delete from public.content_items where id = p_content_id and author_id = p_actor;
  get diagnostics v_count = row_count;
  if v_count = 0 then
    raise exception 'content_not_found' using errcode = 'P0002';
  end if;
  v_cached := jsonb_build_object(
    'ok', true,
    'data', jsonb_build_object('contentId', p_content_id, 'status', 'deleted', 'purged', true),
    'requestId', p_request_id,
    'serverTime', now()
  );
  insert into public.request_receipts (actor_id, request_id, action, response)
  values (p_actor, p_request_id, 'delete_content', v_cached);
  return v_cached;
end;
$$;

revoke all on function public.withdraw_report_apply(uuid, uuid, uuid) from public, anon, authenticated;
revoke all on function public.delete_own_content_apply(uuid, uuid, uuid) from public, anon, authenticated;
grant execute on function public.withdraw_report_apply(uuid, uuid, uuid) to service_role;
grant execute on function public.delete_own_content_apply(uuid, uuid, uuid) to service_role;
