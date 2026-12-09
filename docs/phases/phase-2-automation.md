# Phase 2: Automation (scheduled collection and reporting)

**Status:** Not started. Begins only after Phase 1 exit criteria are met.  
**Target:** 4–6 weeks · aim £0–15/month (spec envelope £15–50)

## Goal
Stop doing repeatable collection by hand. Keep history in a database. Reports arrive on schedule; the owner only reviews and approves.

## Default design (D-005)
- **Scheduling:** Claude scheduled tasks (weekly review, monthly review, competitor snapshot, review ingestion).
- **Storage:** Supabase (managed Postgres). Schema from spec §4 Phase 2 data model, trimmed to tables actually used in Phase 1.
- **Collection:** Play Developer API (reviews: last 7 days only per call, so weekly minimum; listing read), RevenueCat API, Firebase/BigQuery only if Phase 1 shows a need.
- **Notifications:** owner alert for high-priority events (channel decided in Phase 2; Telegram is the spec default).
- **Fallback:** VPS + n8n only if scheduled tasks can't meet reliability or need unattended API calls Claude can't make.

## Before starting, verify
- [ ] Claude plan usage limits and scheduled-task behaviour for the owner's plan
- [ ] Supabase free-tier limits (DB size, pausing of inactive projects, backups)
- [ ] Play Developer API access: service account with least privilege; secrets in a secrets manager
- [ ] RevenueCat API access on the owner's plan

## Tasks
- [ ] Migrations for the trimmed schema; backup + tested restore
- [ ] Move Sheets history into Supabase
- [ ] Collectors: reviews, competitor listing snapshots, keyword observations, app/revenue metrics
- [ ] Idempotent jobs, retries with backoff, run log table (`research_runs`), failure alerts
- [ ] Scheduled weekly and monthly reviews reading from the DB
- [ ] Update architecture diagram (dotted → solid)

## Exit criteria (spec)
Reliable scheduled runs · visible, recoverable failures · queryable history · reports link to evidence · tested backup/restore · owner approval loop works · running cost measured and within budget.
