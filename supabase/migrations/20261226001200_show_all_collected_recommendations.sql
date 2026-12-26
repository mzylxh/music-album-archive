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
  where c.kind = 'recommendation' and c.status = 'published';

  for rec in
    select c.id, c.display_name, c.body, c.source, c.source_label, c.created_at, c.updated_at,
      c.author_id = v_viewer as owned, r.artist, r.album_title, r.workflow_status,
      r.merged_into_content_id,
      target.artist || '《' || target.album_title || '》' as merged_into_label,
      count(v.user_id) as votes,
      coalesce(bool_or(v.user_id = v_viewer), false) as voted,
      greatest(c.created_at, coalesce(max(v.created_at), c.created_at)) + interval '30 minutes' as freshness_ends
    from public.content_items c
    join public.recommendation_details r on r.content_id = c.id
    left join public.recommendation_details target on target.content_id = r.merged_into_content_id
    left join public.recommendation_votes v on v.content_id = c.id
    where c.kind = 'recommendation' and c.status = 'published'
    group by c.id, r.content_id, target.content_id
    order by
      (r.merged_into_content_id is not null) asc,
      (r.workflow_status = 'not_planned') asc,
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
      'merged', rec.merged_into_content_id is not null,
      'mergedInto', rec.merged_into_content_id,
      'mergedIntoLabel', rec.merged_into_label,
      'votable', rec.merged_into_content_id is null and rec.workflow_status <> 'not_planned',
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

grant execute on function public.get_recommendation_pool(integer, integer) to anon, authenticated;
