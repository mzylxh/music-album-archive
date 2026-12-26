-- Admin Edge Functions use the service role for whitelist checks and the
-- moderation dashboard. Browser roles remain revoked by earlier migrations.
grant usage on schema public to service_role;
grant select, insert, update, delete, truncate, references, trigger
  on all tables in schema public to service_role;
grant usage, select, update on all sequences in schema public to service_role;
