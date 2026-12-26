create or replace function public.get_recommendation_pool(
  p_offset integer default 0,
  p_limit integer default 50
)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_viewer uuid := auth.uid();
  v_limit integer := greatest(1, least(coalesce(p_limit, 50), 100));
  v_offset integer := greatest(0, coalesce(p_offset, 0));
  v_items jsonb := '[]'::jsonb;
  v_total bigint := 0;
  rec record;
begin
  select count(*) into v_total
  from public.content_items c
  join public.recommendation_details r on r.content_id = c.id
  where c.kind = 'recommendation' and c.status = 'published'
    and r.merged_into_content_id is null and r.workflow_status <> 'not_planned';

  for rec in
    select c.id, c.display_name, c.body, c.source, c.source_label, c.created_at, c.updated_at,
      c.author_id = v_viewer as owned, r.artist, r.album_title, r.workflow_status,
      count(v.user_id) as votes,
      max(v.created_at) as last_vote_at,
      coalesce(bool_or(v.user_id = v_viewer), false) as voted,
      greatest(c.created_at, coalesce(max(v.created_at), c.created_at)) + interval '30 minutes' as freshness_ends
    from public.content_items c
    join public.recommendation_details r on r.content_id = c.id
    left join public.recommendation_votes v on v.content_id = c.id
    where c.kind = 'recommendation' and c.status = 'published'
      and r.merged_into_content_id is null and r.workflow_status <> 'not_planned'
    group by c.id, r.content_id, r.artist, r.album_title, r.workflow_status
    order by
      (greatest(c.created_at, coalesce(max(v.created_at), c.created_at)) > now() - interval '30 minutes') desc,
      count(v.user_id) desc, c.created_at desc, c.id desc
    limit v_limit offset v_offset
  loop
    v_items := v_items || jsonb_build_array(jsonb_build_object(
      'id', rec.id,
      'artist', rec.artist,
      'album', rec.album_title,
      'reason', rec.body,
      'recommender', rec.display_name,
      'votes', rec.votes,
      'voted', rec.voted,
      'owned', rec.owned,
      'source', rec.source,
      'sourceLabel', rec.source_label,
      'workflowStatus', rec.workflow_status,
      'freshUntil', case when rec.freshness_ends > now() then rec.freshness_ends else null end,
      'createdAt', rec.created_at,
      'updatedAt', rec.updated_at
    ));
  end loop;

  return jsonb_build_object(
    'items', v_items,
    'total', v_total,
    'nextOffset', case when v_offset + jsonb_array_length(v_items) < v_total
      then v_offset + jsonb_array_length(v_items) else null end
  );
end;
$$;

create or replace function public.get_site_feed(
  p_cursor_at timestamptz default null,
  p_cursor_id uuid default null,
  p_limit integer default 30
)
returns jsonb
language sql
stable
security definer
set search_path = public, private, pg_temp
as $$
  select public.get_content_page('site_suggestion', null, p_cursor_at, p_cursor_id, p_limit);
$$;

create or replace function public.get_my_activity(p_limit integer default 50)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_viewer uuid := auth.uid();
  v_limit integer := greatest(1, least(coalesce(p_limit, 50), 100));
  v_content jsonb := '[]'::jsonb;
  rec record;
begin
  if v_viewer is null then
    return jsonb_build_object('content', '[]'::jsonb, 'ratings', '[]'::jsonb, 'trackVotes', '[]'::jsonb);
  end if;

  for rec in
    select c.id, c.kind, c.album_slug, c.display_name, c.body, c.status, c.source,
      c.source_label, c.created_at, c.updated_at, m.memory_year, m.city_key,
      r.artist, r.album_title, r.workflow_status
    from public.content_items c
    left join public.memory_details m on m.content_id = c.id
    left join public.recommendation_details r on r.content_id = c.id
    where c.author_id = v_viewer and c.status <> 'deleted'
    order by c.created_at desc
    limit v_limit
  loop
    v_content := v_content || jsonb_build_array(jsonb_build_object(
      'id', rec.id, 'kind', rec.kind, 'albumSlug', rec.album_slug,
      'displayName', rec.display_name, 'body', rec.body, 'status', rec.status,
      'source', rec.source, 'sourceLabel', rec.source_label,
      'createdAt', rec.created_at, 'updatedAt', rec.updated_at,
      'details', case rec.kind
        when 'memory' then jsonb_build_object('year', rec.memory_year, 'cityKey', rec.city_key)
        when 'recommendation' then jsonb_build_object(
          'artist', rec.artist, 'albumTitle', rec.album_title, 'workflowStatus', rec.workflow_status
        )
        else '{}'::jsonb
      end
    ));
  end loop;

  return jsonb_build_object(
    'content', v_content,
    'ratings', coalesce((
      select jsonb_agg(jsonb_build_object('albumSlug', album_slug, 'updatedAt', updated_at) order by updated_at desc)
      from public.album_rating_submissions where user_id = v_viewer
    ), '[]'::jsonb),
    'trackVotes', coalesce((
      select jsonb_agg(jsonb_build_object('albumSlug', album_slug, 'trackKey', track_key, 'updatedAt', updated_at) order by updated_at desc)
      from public.favorite_track_votes where user_id = v_viewer
    ), '[]'::jsonb),
    'tagSelections', coalesce((
      select jsonb_agg(jsonb_build_object('albumSlug', album_slug, 'tagKey', tag_key) order by album_slug, tag_key)
      from public.album_tag_selections where user_id = v_viewer
    ), '[]'::jsonb)
  );
end;
$$;

grant execute on function public.get_content_page(text, text, timestamptz, uuid, integer) to anon, authenticated;
grant execute on function public.get_album_community(text) to anon, authenticated;
grant execute on function public.get_recommendation_pool(integer, integer) to anon, authenticated;
grant execute on function public.get_site_feed(timestamptz, uuid, integer) to anon, authenticated;
grant execute on function public.get_my_activity(integer) to authenticated;
