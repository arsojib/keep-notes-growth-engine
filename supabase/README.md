# Supabase (OyOy Soft account)

- Project ref: `ybwgrdlfkuczvytfvzqh` · Claude connector: **`Supabase_KeepNotes`** only (the plain `Supabase` connector is another company's).
- Schema `play`: raw Play Console reports. Not exposed to the API (deny-all).

## Play report import
| Part | Detail |
|---|---|
| Function | `functions/play-report-import` (deployed, `verify_jwt=false`, own token check) |
| Source | `gs://pubsite__rev_03389579663493515878` via service account `play-reports-reader@keep-notes-48ed7.iam.gserviceaccount.com` (read-only scope) |
| Secrets | Edge secret `PLAY_SA_KEY_JSON` (entered by owner in dashboard). Vault secret `play_import_cron_token` (random, generated in DB) |
| Schedule | pg_cron `play-report-import-daily`, 06:17 UTC, months=2 |
| Reports | installs (overview, country), store_performance (country, traffic_source), ratings (overview, country), crashes (overview, app_version), reviews, subscriptions (country) |
| Idempotency | File re-imported only when its GCS generation changes |
| Logs | `play.import_runs` (status, counts, error) |

## Manual run / backfill (SQL)
```sql
select net.http_post(
  url := 'https://ybwgrdlfkuczvytfvzqh.supabase.co/functions/v1/play-report-import',
  headers := jsonb_build_object('Content-Type','application/json','x-cron-token',(select decrypted_secret from vault.decrypted_secrets where name='play_import_cron_token')),
  body := '{"months":6,"max_files":40}'::jsonb, timeout_milliseconds := 150000);
-- repeat until files_remaining = 0:
select * from play.import_runs order by id desc limit 5;
```
