-- Remove content-length restrictions and album/year context restrictions from public interactions.
alter table public.content_items drop constraint if exists content_items_display_name_check;
alter table public.content_items drop constraint if exists content_items_body_check;
alter table public.memory_details drop constraint if exists memory_details_scene_check;
alter table public.memory_details drop constraint if exists memory_details_city_key_fkey;
alter table public.recommendation_details drop constraint if exists recommendation_details_artist_check;
alter table public.recommendation_details drop constraint if exists recommendation_details_album_title_check;
alter table public.content_reports drop constraint if exists content_reports_note_check;

create or replace function private.normalize_identity_key(p_value text)
returns text
language sql
immutable
set search_path = public, private, pg_temp
as $$
  select regexp_replace(lower(coalesce(p_value, '')), '[[:space:][:punct:]·•　]+', '', 'g');
$$;

create or replace function public.community_apply(
  p_actor uuid,
  p_action text,
  p_payload jsonb,
  p_request_id uuid,
  p_review jsonb default '{}'::jsonb,
  p_ip_hash text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_cached jsonb;
  v_limits jsonb;
  v_action_group text;
  v_write_limit integer;
  v_ip_limit integer;
  v_text_ten_limit integer;
  v_text_day_limit integer;
  v_report_day_limit integer;
  v_count bigint;
  v_result jsonb := '{}'::jsonb;
  v_id uuid;
  v_album_slug text;
  v_content public.content_items%rowtype;
  v_kind text;
  v_status text;
  v_display_name text;
  v_body text;
  v_artist text;
  v_album_title text;
  v_normalized_artist text;
  v_normalized_album text;
  v_year integer;
  v_city_key text;
  v_scores jsonb;
  v_tags jsonb;
  v_track_key text;
  v_expected integer;
  v_provided integer;
  v_distinct integer;
  v_reason text;
  v_note text;
  v_desired boolean;
begin
  if p_actor is null or p_action is null or p_request_id is null or p_payload is null then
    raise exception 'invalid_request' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_actor::text || ':' || p_request_id::text, 0));
  select response into v_cached
  from public.request_receipts
  where actor_id = p_actor and request_id = p_request_id;
  if found then
    return v_cached;
  end if;

  if not exists (select 1 from auth.users where id = p_actor) then
    raise exception 'unknown_actor' using errcode = '28000';
  end if;

  select value into v_limits from public.community_settings where setting_key = 'rate_limits';
  v_limits := coalesce(v_limits, '{}'::jsonb);
  v_write_limit := coalesce((v_limits->>'writePerMinute')::integer, 30);
  v_ip_limit := coalesce((v_limits->>'writePerMinutePerIp')::integer, 90);
  v_text_ten_limit := coalesce((v_limits->>'textPerTenMinutes')::integer, 3);
  v_text_day_limit := coalesce((v_limits->>'textPerDay')::integer, 20);
  v_report_day_limit := coalesce((v_limits->>'reportsPerDay')::integer, 10);

  if p_action in ('create_content', 'update_content') then
    v_action_group := 'text';
  elsif p_action = 'report_content' then
    v_action_group := 'report';
  else
    v_action_group := 'engagement';
  end if;

  select count(*) into v_count from public.rate_limit_events
  where actor_id = p_actor and created_at > now() - interval '1 minute';
  if v_count >= v_write_limit then
    raise exception 'rate_limited' using errcode = 'P0001', detail = '60';
  end if;

  if p_ip_hash is not null then
    select count(*) into v_count from public.rate_limit_events
    where ip_hash = p_ip_hash and created_at > now() - interval '1 minute';
    if v_count >= v_ip_limit then
      raise exception 'rate_limited' using errcode = 'P0001', detail = '60';
    end if;
  end if;

  if v_action_group = 'text' then
    select count(*) into v_count from public.rate_limit_events
    where actor_id = p_actor and action_group = 'text' and created_at > now() - interval '10 minutes';
    if v_count >= v_text_ten_limit then
      raise exception 'rate_limited' using errcode = 'P0001', detail = '600';
    end if;
    select count(*) into v_count from public.rate_limit_events
    where actor_id = p_actor and action_group = 'text' and created_at > now() - interval '1 day';
    if v_count >= v_text_day_limit then
      raise exception 'rate_limited' using errcode = 'P0001', detail = '86400';
    end if;
  elsif v_action_group = 'report' then
    select count(*) into v_count from public.rate_limit_events
    where actor_id = p_actor and action_group = 'report' and created_at > now() - interval '1 day';
    if v_count >= v_report_day_limit then
      raise exception 'rate_limited' using errcode = 'P0001', detail = '86400';
    end if;
  end if;

  insert into public.rate_limit_events (actor_id, ip_hash, action_group)
  values (p_actor, nullif(p_ip_hash, ''), v_action_group);

  if p_action = 'rate_album' then
    v_album_slug := nullif(p_payload->>'albumSlug', '');
    if not exists (select 1 from public.albums where album_slug = v_album_slug and published) then
      raise exception 'album_not_found' using errcode = 'P0002';
    end if;
    v_scores := p_payload->'scores';
    if v_scores is null or jsonb_typeof(v_scores) <> 'object' then
      raise exception 'invalid_rating' using errcode = '22023';
    end if;
    select count(*) into v_expected from public.album_dimensions where album_slug = v_album_slug;
    select count(*) into v_provided from jsonb_object_keys(v_scores);
    if v_expected = 0 or v_expected <> v_provided then
      raise exception 'invalid_rating' using errcode = '22023';
    end if;
    if exists (
      select 1 from jsonb_each_text(v_scores) e
      where e.value !~ '^[1-5]$'
        or not exists (
          select 1 from public.album_dimensions d
          where d.album_slug = v_album_slug and d.dimension_key = e.key
        )
    ) then
      raise exception 'invalid_rating' using errcode = '22023';
    end if;
    insert into public.album_rating_submissions (album_slug, user_id)
    values (v_album_slug, p_actor)
    on conflict (album_slug, user_id) do update set updated_at = now();
    delete from public.album_rating_values
    where album_slug = v_album_slug and user_id = p_actor;
    insert into public.album_rating_values (album_slug, user_id, dimension_key, score)
    select v_album_slug, p_actor, e.key, e.value::smallint from jsonb_each_text(v_scores) e;
    v_result := jsonb_build_object('albumSlug', v_album_slug);

  elsif p_action = 'set_favorite_track' then
    v_album_slug := nullif(p_payload->>'albumSlug', '');
    v_track_key := nullif(p_payload->>'trackKey', '');
    if v_track_key is null then
      delete from public.favorite_track_votes
      where album_slug = v_album_slug and user_id = p_actor;
    else
      if not exists (
        select 1 from public.album_tracks t join public.albums a on a.album_slug = t.album_slug
        where t.album_slug = v_album_slug and t.track_key = v_track_key and a.published
      ) then
        raise exception 'track_not_found' using errcode = 'P0002';
      end if;
      insert into public.favorite_track_votes (album_slug, user_id, track_key)
      values (v_album_slug, p_actor, v_track_key)
      on conflict (album_slug, user_id) do update
      set track_key = excluded.track_key, updated_at = now();
    end if;
    v_result := jsonb_build_object('albumSlug', v_album_slug, 'trackKey', v_track_key);

  elsif p_action = 'set_tags' then
    v_album_slug := nullif(p_payload->>'albumSlug', '');
    if not exists (select 1 from public.albums where album_slug = v_album_slug and published) then
      raise exception 'album_not_found' using errcode = 'P0002';
    end if;
    v_tags := p_payload->'tags';
    if v_tags is null or jsonb_typeof(v_tags) <> 'array' then
      raise exception 'invalid_tags' using errcode = '22023';
    end if;
    select count(*), count(distinct value) into v_provided, v_distinct
    from jsonb_array_elements_text(v_tags);
    if v_provided <> v_distinct or exists (
      select 1 from jsonb_array_elements_text(v_tags) t(tag_key)
      where not exists (
        select 1 from public.album_tags a
        where a.album_slug = v_album_slug and a.tag_key = t.tag_key
      )
    ) then
      raise exception 'invalid_tags' using errcode = '22023';
    end if;
    delete from public.album_tag_selections
    where album_slug = v_album_slug and user_id = p_actor;
    insert into public.album_tag_selections (album_slug, user_id, tag_key)
    select v_album_slug, p_actor, value from jsonb_array_elements_text(v_tags);
    v_result := jsonb_build_object('albumSlug', v_album_slug, 'tags', v_tags);

  elsif p_action = 'clear_album_activity' then
    v_album_slug := nullif(p_payload->>'albumSlug', '');
    delete from public.album_rating_submissions
    where album_slug = v_album_slug and user_id = p_actor;
    delete from public.favorite_track_votes
    where album_slug = v_album_slug and user_id = p_actor;
    delete from public.album_tag_selections
    where album_slug = v_album_slug and user_id = p_actor;
    v_result := jsonb_build_object('albumSlug', v_album_slug, 'cleared', true);

  elsif p_action in ('create_content', 'update_content') then
    v_status := p_review->>'status';
    if v_status not in ('published', 'pending') then
      raise exception 'invalid_review_status' using errcode = '22023';
    end if;
    v_display_name := coalesce(nullif(btrim(p_review->>'displayName'), ''), '匿名听众');
    v_body := coalesce(p_review->>'body', '');

    if p_action = 'create_content' then
      v_kind := p_payload->>'kind';
      if v_kind not in ('album_note', 'disagreement', 'memory', 'site_suggestion', 'recommendation') then
        raise exception 'invalid_content_kind' using errcode = '22023';
      end if;
      if v_kind in ('album_note', 'disagreement', 'memory') then
        if not exists (select 1 from public.albums where album_slug = p_payload->>'albumSlug' and published) then
          raise exception 'album_not_found' using errcode = 'P0002';
        end if;
      end if;
      insert into public.content_items (
        kind, album_slug, author_id, display_name, body, status, source, idempotency_key, published_at
      ) values (
        v_kind,
        case when v_kind in ('album_note', 'disagreement', 'memory') then p_payload->>'albumSlug' else null end,
        p_actor, v_display_name, v_body, v_status,
        case when p_payload @> '{"migration":true}'::jsonb then 'migrated' else 'listener' end,
        p_request_id::text,
        case when v_status = 'published' then now() else null end
      ) returning id into v_id;
    else
      v_id := nullif(p_payload->>'contentId', '')::uuid;
      select * into v_content from public.content_items
      where id = v_id and author_id = p_actor and status <> 'deleted'
      for update;
      if not found then
        raise exception 'content_not_found' using errcode = 'P0002';
      end if;
      v_kind := v_content.kind;
      update public.content_items
      set display_name = v_display_name, body = v_body, status = v_status,
          published_at = case when v_status = 'published' then coalesce(published_at, now()) else published_at end
      where id = v_id;
      delete from public.memory_details where content_id = v_id;
      delete from public.recommendation_details where content_id = v_id;
    end if;

    if v_kind = 'memory' then
      v_year := nullif(p_review->>'year', '')::integer;
      v_city_key := nullif(p_review->>'cityKey', '');
      if v_year is null or v_year < 1900 or v_year > 2100 or v_city_key is null then
        raise exception 'invalid_memory' using errcode = '22023';
      end if;
      insert into public.memory_details (content_id, memory_year, city_key, scene)
      values (v_id, v_year, v_city_key, coalesce(v_body, ''));
    elsif v_kind = 'recommendation' then
      v_artist := btrim(coalesce(p_review->>'artist', ''));
      v_album_title := btrim(coalesce(p_review->>'albumTitle', ''));
      if v_artist = '' or v_album_title = '' then
        raise exception 'invalid_recommendation' using errcode = '22023';
      end if;
      v_normalized_artist := private.normalize_identity_key(v_artist);
      v_normalized_album := private.normalize_identity_key(v_album_title);
      if v_normalized_artist = '' or v_normalized_album = '' then
        raise exception 'invalid_recommendation' using errcode = '22023';
      end if;
      insert into public.recommendation_details (
        content_id, artist, album_title, normalized_artist, normalized_album, normalized_key
      ) values (
        v_id, v_artist, v_album_title, v_normalized_artist, v_normalized_album,
        v_normalized_artist || '|' || v_normalized_album
      );
    end if;
    v_result := jsonb_build_object('contentId', v_id, 'kind', v_kind, 'status', v_status);

  elsif p_action = 'delete_content' then
    v_id := nullif(p_payload->>'contentId', '')::uuid;
    select * into v_content from public.content_items
    where id = v_id and author_id = p_actor and status <> 'deleted' for update;
    if not found then
      raise exception 'content_not_found' using errcode = 'P0002';
    end if;
    update public.content_items
    set status = 'deleted', display_name = '匿名听众', body = '', source_label = null, moderated_at = now()
    where id = v_id;
    delete from public.memory_details where content_id = v_id;
    delete from public.recommendation_details where content_id = v_id;
    v_result := jsonb_build_object('contentId', v_id, 'status', 'deleted');

  elsif p_action = 'set_recommendation_vote' then
    v_id := nullif(p_payload->>'contentId', '')::uuid;
    if coalesce(jsonb_typeof(p_payload->'voted'), 'missing') <> 'boolean' then
      raise exception 'invalid_vote' using errcode = '22023';
    end if;
    v_desired := (p_payload->>'voted')::boolean;
    if not exists (
      select 1 from public.content_items c join public.recommendation_details r on r.content_id = c.id
      where c.id = v_id and c.kind = 'recommendation' and c.status = 'published'
        and r.merged_into_content_id is null and r.workflow_status <> 'not_planned'
    ) then
      raise exception 'recommendation_not_found' using errcode = 'P0002';
    end if;
    if v_desired then
      insert into public.recommendation_votes (content_id, user_id)
      values (v_id, p_actor) on conflict (content_id, user_id) do nothing;
    else
      delete from public.recommendation_votes where content_id = v_id and user_id = p_actor;
    end if;
    v_result := jsonb_build_object('contentId', v_id, 'voted', v_desired);

  elsif p_action = 'report_content' then
    v_id := nullif(p_payload->>'contentId', '')::uuid;
    v_reason := p_payload->>'reason';
    v_note := coalesce(p_payload->>'note', '');
    if v_reason not in ('spam', 'abuse', 'privacy', 'copyright', 'off_topic', 'other') then
      raise exception 'invalid_report_reason' using errcode = '22023';
    end if;
    if not exists (select 1 from public.content_items where id = v_id and status = 'published') then
      raise exception 'content_not_found' using errcode = 'P0002';
    end if;
    insert into public.content_reports (content_id, reporter_id, reason, note)
    values (v_id, p_actor, v_reason, v_note)
    on conflict (content_id, reporter_id) do nothing;
    v_result := jsonb_build_object('contentId', v_id, 'reported', true);
  else
    raise exception 'unknown_action' using errcode = '22023';
  end if;

  v_cached := jsonb_build_object(
    'ok', true,
    'data', v_result,
    'requestId', p_request_id,
    'serverTime', now(),
    'ruleVersion', p_review->>'ruleVersion'
  );
  insert into public.request_receipts (actor_id, request_id, action, response)
  values (p_actor, p_request_id, p_action, v_cached);
  return v_cached;
end;
$$;

revoke all on function public.community_apply(uuid, text, jsonb, uuid, jsonb, text) from public, anon, authenticated;
grant execute on function public.community_apply(uuid, text, jsonb, uuid, jsonb, text) to service_role;
