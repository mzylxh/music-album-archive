create extension if not exists pg_cron;

select cron.schedule(
  'community-cleanup-daily',
  '20 3 * * *',
  $$select public.community_cleanup();$$
);
