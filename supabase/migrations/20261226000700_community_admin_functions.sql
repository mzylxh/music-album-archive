create or replace function private.admin_role(p_user_id uuid)
returns text
language sql
stable
security definer
set search_path = public, private, pg_temp
as $$
  select role from public.admin_users where user_id = p_user_id;
$$;

create or replace function public.admin_apply(
  p_actor uuid,
  p_action text,
  p_payload jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_role text;
  v_id uuid;
  v_target_id uuid;
  v_status text;
  v_reason text;
  v_content public.content_items%rowtype;
  v_artist text;
  v_album_title text;
  v_count bigint;
  v_result jsonb := '{}'::jsonb;
begin
  v_role := private.admin_role(p_actor);
  if v_role is null then
    raise exception 'admin_required' using errcode = '42501';
  end if;

  if p_action = 'moderate_content' then
    v_id := nullif(p_payload->>'contentId', '')::uuid;
    v_status := p_payload->>'status';
    v_reason := left(coalesce(p_payload->>'reason', ''), 300);
    if v_status not in ('published', 'hidden', 'deleted') then
      raise exception 'invalid_moderation_status' using errcode = '22023';
    end if;
    select * into v_content from public.content_items where id = v_id for update;
    if not found then
      raise exception 'content_not_found' using errcode = 'P0002';
    end if;
    update public.content_items
    set status = v_status,
        published_at = case when v_status = 'published' then coalesce(published_at, now()) else published_at end,
        moderated_at = now(), moderated_by = p_actor
    where id = v_id;
    insert into public.moderation_actions (
      content_id, admin_id, action, reason, before_status, after_status
    ) values (v_id, p_actor, 'moderate_content', v_reason, v_content.status, v_status);
    v_result := jsonb_build_object('contentId', v_id, 'status', v_status);

  elsif p_action = 'purge_content' then
    v_id := nullif(p_payload->>'contentId', '')::uuid;
    v_reason := left(coalesce(p_payload->>'reason', ''), 300);
    select * into v_content from public.content_items where id = v_id for update;
    if not found then
      raise exception 'content_not_found' using errcode = 'P0002';
    end if;
    insert into public.moderation_actions (
      content_id, admin_id, action, reason, before_status, after_status, details
    ) values (
      v_id, p_actor, 'purge_content', v_reason, v_content.status, 'purged',
      jsonb_build_object('kind', v_content.kind, 'albumSlug', v_content.album_slug)
    );
    delete from public.content_items where id = v_id;
    v_result := jsonb_build_object('contentId', v_id, 'purged', true);

  elsif p_action = 'resolve_report' then
    v_id := nullif(p_payload->>'reportId', '')::uuid;
    v_status := p_payload->>'status';
    if v_status not in ('resolved', 'dismissed') then
      raise exception 'invalid_report_status' using errcode = '22023';
    end if;
    update public.content_reports
    set status = v_status, resolved_by = p_actor, updated_at = now()
    where id = v_id and status = 'open';
    if not found then
      raise exception 'report_not_found' using errcode = 'P0002';
    end if;
    insert into public.moderation_actions (admin_id, action, details)
    values (p_actor, 'resolve_report', jsonb_build_object('reportId', v_id, 'status', v_status));
    v_result := jsonb_build_object('reportId', v_id, 'status', v_status);

  elsif p_action = 'set_recommendation_workflow' then
    v_id := nullif(p_payload->>'contentId', '')::uuid;
    v_status := p_payload->>'status';
    if v_status not in ('open', 'shortlisted', 'planned', 'producing', 'published', 'not_planned') then
      raise exception 'invalid_workflow_status' using errcode = '22023';
    end if;
    update public.recommendation_details
    set workflow_status = v_status, updated_at = now()
    where content_id = v_id and merged_into_content_id is null;
    if not found then
      raise exception 'recommendation_not_found' using errcode = 'P0002';
    end if;
    insert into public.moderation_actions (content_id, admin_id, action, details)
    values (v_id, p_actor, 'set_recommendation_workflow', jsonb_build_object('status', v_status));
    v_result := jsonb_build_object('contentId', v_id, 'status', v_status);

  elsif p_action = 'merge_recommendation' then
    v_id := nullif(p_payload->>'sourceId', '')::uuid;
    v_target_id := nullif(p_payload->>'targetId', '')::uuid;
    if v_id = v_target_id then
      raise exception 'cannot_merge_self' using errcode = '22023';
    end if;
    select count(*) into v_count from public.recommendation_details r
    where r.content_id in (v_id, v_target_id) and r.merged_into_content_id is null;
    if v_count <> 2 then
      raise exception 'recommendation_not_found' using errcode = 'P0002';
    end if;
    insert into public.recommendation_votes (content_id, user_id, created_at)
    select v_target_id, user_id, created_at from public.recommendation_votes where content_id = v_id
    on conflict (content_id, user_id) do nothing;
    delete from public.recommendation_votes where content_id = v_id;
    update public.recommendation_details
    set merged_into_content_id = v_target_id, merged_at = now(), updated_at = now()
    where content_id = v_id;
    insert into public.moderation_actions (content_id, admin_id, action, details)
    values (v_id, p_actor, 'merge_recommendation', jsonb_build_object('targetId', v_target_id));
    v_result := jsonb_build_object('sourceId', v_id, 'targetId', v_target_id);

  elsif p_action = 'edit_recommendation' then
    v_id := nullif(p_payload->>'contentId', '')::uuid;
    v_artist := btrim(coalesce(p_payload->>'artist', ''));
    v_album_title := btrim(coalesce(p_payload->>'albumTitle', ''));
    if v_artist = '' or v_album_title = '' then
      raise exception 'invalid_recommendation' using errcode = '22023';
    end if;
    update public.recommendation_details
    set artist = v_artist, album_title = v_album_title,
        normalized_artist = private.normalize_identity_key(v_artist),
        normalized_album = private.normalize_identity_key(v_album_title),
        normalized_key = private.normalize_identity_key(v_artist) || '|' || private.normalize_identity_key(v_album_title),
        updated_at = now()
    where content_id = v_id and merged_into_content_id is null;
    if not found then
      raise exception 'recommendation_not_found' using errcode = 'P0002';
    end if;
    insert into public.moderation_actions (content_id, admin_id, action, details)
    values (v_id, p_actor, 'edit_recommendation', jsonb_build_object('artist', v_artist, 'albumTitle', v_album_title));
    v_result := jsonb_build_object('contentId', v_id);

  elsif p_action = 'update_settings' then
    if v_role <> 'owner' then
      raise exception 'owner_required' using errcode = '42501';
    end if;
    if p_payload->>'key' not in ('rate_limits') or jsonb_typeof(p_payload->'value') <> 'object' then
      raise exception 'invalid_setting' using errcode = '22023';
    end if;
    insert into public.community_settings (setting_key, value)
    values (p_payload->>'key', p_payload->'value')
    on conflict (setting_key) do update set value = excluded.value, updated_at = now();
    insert into public.moderation_actions (admin_id, action, details)
    values (p_actor, 'update_settings', jsonb_build_object('key', p_payload->>'key'));
    v_result := jsonb_build_object('key', p_payload->>'key');
  else
    raise exception 'unknown_admin_action' using errcode = '22023';
  end if;

  return jsonb_build_object('ok', true, 'data', v_result, 'serverTime', now());
end;
$$;

create or replace function public.community_cleanup()
returns jsonb
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_receipts bigint := 0;
  v_limits bigint := 0;
begin
  delete from public.request_receipts where created_at < now() - interval '7 days';
  get diagnostics v_receipts = row_count;
  delete from public.rate_limit_events where created_at < now() - interval '30 days';
  get diagnostics v_limits = row_count;
  return jsonb_build_object('receiptsDeleted', v_receipts, 'rateEventsDeleted', v_limits, 'serverTime', now());
end;
$$;

revoke all on function public.admin_apply(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function public.admin_apply(uuid, text, jsonb) to service_role;
revoke all on function public.community_cleanup() from public, anon, authenticated;
grant execute on function public.community_cleanup() to service_role;
