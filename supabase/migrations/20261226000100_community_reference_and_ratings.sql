create schema if not exists private;
revoke all on schema private from public;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  github_user_id bigint not null unique,
  role text not null check (role in ('owner', 'moderator')),
  created_at timestamptz not null default now()
);

create table if not exists public.albums (
  album_slug text primary key,
  artist text not null,
  title text not null,
  release_year integer not null check (release_year between 1900 and 2100),
  published boolean not null default true,
  synced_at timestamptz not null default now()
);

create table if not exists public.album_dimensions (
  album_slug text not null references public.albums(album_slug) on delete cascade,
  dimension_key text not null,
  label text not null,
  position smallint not null check (position > 0),
  primary key (album_slug, dimension_key),
  unique (album_slug, position)
);

create table if not exists public.album_tracks (
  album_slug text not null references public.albums(album_slug) on delete cascade,
  track_key text not null,
  title text not null,
  position smallint not null check (position > 0),
  primary key (album_slug, track_key),
  unique (album_slug, position)
);

create table if not exists public.album_tags (
  album_slug text not null references public.albums(album_slug) on delete cascade,
  tag_key text not null,
  label text not null,
  position smallint not null check (position > 0),
  primary key (album_slug, tag_key),
  unique (album_slug, position)
);

create table if not exists public.cities (
  city_key text primary key,
  name text not null,
  latitude numeric(9, 6) not null check (latitude between -90 and 90),
  longitude numeric(9, 6) not null check (longitude between -180 and 180),
  enabled boolean not null default true
);

create table if not exists public.album_rating_submissions (
  album_slug text not null references public.albums(album_slug) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (album_slug, user_id)
);

create table if not exists public.album_rating_values (
  album_slug text not null,
  user_id uuid not null,
  dimension_key text not null,
  score smallint not null check (score between 1 and 5),
  primary key (album_slug, user_id, dimension_key),
  foreign key (album_slug, user_id)
    references public.album_rating_submissions(album_slug, user_id) on delete cascade,
  foreign key (album_slug, dimension_key)
    references public.album_dimensions(album_slug, dimension_key) on delete cascade
);

create table if not exists public.favorite_track_votes (
  album_slug text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  track_key text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (album_slug, user_id),
  foreign key (album_slug, track_key)
    references public.album_tracks(album_slug, track_key) on delete cascade
);

create table if not exists public.album_tag_selections (
  album_slug text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  tag_key text not null,
  created_at timestamptz not null default now(),
  primary key (album_slug, user_id, tag_key),
  foreign key (album_slug, tag_key)
    references public.album_tags(album_slug, tag_key) on delete cascade
);
