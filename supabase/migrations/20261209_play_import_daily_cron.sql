-- Daily at 06:17 UTC: import current + previous month (files only re-imported when changed in GCS)
select cron.schedule(
  'play-report-import-daily',
  '17 6 * * *',
  $$ select net.http_post(
       url := 'https://ybwgrdlfkuczvytfvzqh.supabase.co/functions/v1/play-report-import',
       headers := jsonb_build_object('Content-Type','application/json','x-cron-token',(select decrypted_secret from vault.decrypted_secrets where name='play_import_cron_token')),
       body := '{"months":2,"max_files":60}'::jsonb,
       timeout_milliseconds := 150000) $$
);
