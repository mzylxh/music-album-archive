create or replace function public.get_content_page(
  p_kind text,
  p_album_slug text default null,
  p_cursor_at timestamptz default null,
  p_cursor_id uuid default null,
  p_limit integer default 20
)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_viewer uuid := auth.uid();
  v_limit integer := greatest(1, least(coalesce(p_limit, 20), 50));
  v_items jsonb := '[]'::jsonb;
  v_total bigint := 0;
  v_page_count integer := 0;
  v_last_at timestamptz;
  v_last_id uuid;
  rec record;
begin
  if p_kind not in ('album_note', 'disagreement', 'memory', 'site_suggestion', 'recommendation') then
    raise exception 'invalid_content_kind' using errcode = '22023';
  end if;

  if p_kind in ('album_note', 'disagreement', 'memory') then
    if nullif(btrim(p_album_slug), '') is null then
      raise exception 'album_required' using errcode = '22023';
    end if;
  elsif p_album_slug is not null then
    raise exception 'album_not_allowed' using errcode = '22023';
  end if;

  select count(*) into v_total
  from public.content_items c
  left join public.recommendation_details r on r.content_id = c.id
  where c.status = 'published'
    and c.kind = p_kind
    and c.album_slug is not distinct from p_album_slug
    and (
      p_kind <> 'recommendation'
      or (r.content_id is not null and r.merged_into_content_id is null and r.workflow_status <> 'not_planned')
    );

  for rec in
    select c.id, c.kind, c.album_slug, c.display_name, c.body, c.source, c.source_label,
           c.created_at, c.updated_at, c.author_id = v_viewer as owned,
           m.memory_year, m.city_key, ci.name as city_name,
           r.artist, r.album_title, r.workflow_status
    from public.content_items c
    left join public.memory_details m on m.content_id = c.id
    left join public.cities ci on ci.city_key = m.city_key
    left join public.recommendation_details r on r.content_id = c.id
    where c.status = 'published'
      and c.kind = p_kind
      and c.album_slug is not distinct from p_album_slug
      and (
        p_kind <> 'recommendation'
        or (r.content_id is not null and r.merged_into_content_id is null and r.workflow_status <> 'not_planned')
      )
      and (
        p_cursor_at is null
        or (c.created_at, c.id) < (p_cursor_at, coalesce(p_cursor_id, 'ffffffff-ffff-ffff-ffff-ffffffffffff'::uuid))
      )
    order by c.created_at desc, c.id desc
    limit v_limit
  loop
    v_page_count := v_page_count + 1;
    v_last_at := rec.created_at;
    v_last_id := rec.id;
    v_items := v_items || jsonb_build_array(jsonb_build_object(
      'id', rec.id,
      'kind', rec.kind,
      'albumSlug', rec.album_slug,
      'displayName', rec.display_name,
      'body', rec.body,
      'source', rec.source,
      'sourceLabel', rec.source_label,
      'owned', rec.owned,
      'createdAt', rec.created_at,
      'updatedAt', rec.updated_at,
      'details', case rec.kind
        when 'memory' then jsonb_build_object(
          'year', rec.memory_year, 'cityKey', rec.city_key, 'cityName', rec.city_name
        )
        when 'recommendation' then jsonb_build_object(
          'artist', rec.artist, 'albumTitle', rec.album_title, 'workflowStatus', rec.workflow_status
        )
        else '{}'::jsonb
      end
    ));
  end loop;

  return jsonb_build_object(
    'items', v_items,
    'total', v_total,
    'nextCursor', case when v_page_count = v_limit
      then jsonb_build_object('createdAt', v_last_at, 'id', v_last_id)
      else null
    end
  );
end;
$$;

create or replace function public.get_album_community(p_album_slug text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_viewer uuid := auth.uid();
  v_album public.albums%rowtype;
  v_ratings jsonb := '{}'::jsonb;
  v_tracks jsonb := '[]'::jsonb;
  v_tags jsonb := '[]'::jsonb;
  v_rating_count bigint := 0;
  v_my_rating jsonb := null;
  v_my_track text := null;
  v_my_tags jsonb := '[]'::jsonb;
begin
  select * into v_album from public.albums where album_slug = p_album_slug and published;
  if not found then
    raise exception 'album_not_found' using errcode = 'P0002';
  end if;

  select jsonb_object_agg(x.dimension_key, jsonb_build_object(
    'label', x.label,
    'average', x.average_score,
    'count', x.score_count,
    'distribution', x.distribution
  ))
  into v_ratings
  from (
    select d.dimension_key, d.label,
      round(coalesce(avg(v.score)::numeric, 0), 2) as average_score,
      count(v.score) as score_count,
      jsonb_build_array(
        count(*) filter (where v.score = 1),
        count(*) filter (where v.score = 2),
        count(*) filter (where v.score = 3),
        count(*) filter (where v.score = 4),
        count(*) filter (where v.score = 5)
      ) as distribution
    from public.album_dimensions d
    left join public.album_rating_values v
      on v.album_slug = d.album_slug and v.dimension_key = d.dimension_key
    where d.album_slug = p_album_slug
    group by d.dimension_key, d.label, d.position
    order by d.position
  ) x;

  select count(distinct user_id) into v_rating_count
  from public.album_rating_submissions where album_slug = p_album_slug;

  select coalesce(jsonb_agg(jsonb_build_object(
    'key', x.track_key,
    'title', x.title,
    'votes', x.votes,
    'selected', x.selected
  ) order by x.position), '[]'::jsonb)
  into v_tracks
  from (
    select t.track_key, t.title, t.position,
      count(v.user_id) as votes,
      coalesce(bool_or(v.user_id = v_viewer), false) as selected
    from public.album_tracks t
    left join public.favorite_track_votes v
      on v.album_slug = t.album_slug and v.track_key = t.track_key
    where t.album_slug = p_album_slug
    group by t.track_key, t.title, t.position
  ) x;

  select coalesce(jsonb_agg(jsonb_build_object(
    'key', x.tag_key,
    'label', x.label,
    'count', x.votes,
    'selected', x.selected
  ) order by x.position), '[]'::jsonb)
  into v_tags
  from (
    select t.tag_key, t.label, t.position,
      count(s.user_id) as votes,
      coalesce(bool_or(s.user_id = v_viewer), false) as selected
    from public.album_tags t
    left join public.album_tag_selections s
      on s.album_slug = t.album_slug and s.tag_key = t.tag_key
    where t.album_slug = p_album_slug
    group by t.tag_key, t.label, t.position
  ) x;

  if v_viewer is not null then
    select jsonb_object_agg(dimension_key, score) into v_my_rating
    from public.album_rating_values
    where album_slug = p_album_slug and user_id = v_viewer;

    select track_key into v_my_track
    from public.favorite_track_votes
    where album_slug = p_album_slug and user_id = v_viewer;

    select coalesce(jsonb_agg(tag_key order by tag_key), '[]'::jsonb) into v_my_tags
    from public.album_tag_selections
    where album_slug = p_album_slug and user_id = v_viewer;
  end if;

  return jsonb_build_object(
    'album', jsonb_build_object(
      'slug', v_album.album_slug, 'artist', v_album.artist,
      'title', v_album.title, 'releaseYear', v_album.release_year
    ),
    'ratings', coalesce(v_ratings, '{}'::jsonb),
    'ratingCount', v_rating_count,
    'tracks', v_tracks,
    'tags', v_tags,
    'my', jsonb_build_object('rating', v_my_rating, 'trackPick', v_my_track, 'tags', v_my_tags),
    'feed', jsonb_build_object(
      'notes', public.get_content_page('album_note', p_album_slug, null, null, 20),
      'disagreements', public.get_content_page('disagreement', p_album_slug, null, null, 20),
      'memories', public.get_content_page('memory', p_album_slug, null, null, 20)
    )
  );
end;
$$;
