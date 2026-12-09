-- Applied 2026-12-09 to project ybwgrdlfkuczvytfvzqh (connector Supabase_KeepNotes)
create schema if not exists play;
comment on schema play is 'Raw Google Play Console reports imported from the Play report bucket (Keep Notes growth engine). Not exposed to the API.';

create table play.report_files (
  object_name text primary key, report_type text not null, month char(6) not null, dimension text,
  generation text not null, object_updated timestamptz, size_bytes bigint, row_count integer,
  columns text[], imported_at timestamptz not null default now()
);
create table play.report_rows (
  object_name text not null references play.report_files(object_name) on delete cascade,
  row_num integer not null, report_type text not null, dimension text, row_date date, dim_value text,
  data jsonb not null, primary key (object_name, row_num)
);
create index report_rows_type_date_idx on play.report_rows (report_type, dimension, row_date);
create table play.import_runs (
  id bigint generated always as identity primary key, started_at timestamptz not null default now(),
  finished_at timestamptz, status text not null default 'running', params jsonb, files_listed integer,
  files_imported integer, files_unchanged integer, files_remaining integer, rows_imported integer, error text
);
-- Deny-all for API roles (RLS on, no policies; schema not exposed)
alter table play.report_files enable row level security;
alter table play.report_rows  enable row level security;
alter table play.import_runs  enable row level security;
revoke all on schema play from anon, authenticated;
revoke all on all tables in schema play from anon, authenticated;
alter default privileges in schema play revoke all on tables from anon, authenticated;

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

-- Run once (not in a migration file because it creates a random secret):
-- select vault.create_secret(encode(extensions.gen_random_bytes(32),'hex'), 'play_import_cron_token', 'Shared token: pg_cron -> play-report-import edge function');
