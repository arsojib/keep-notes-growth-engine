# Decision log

Format: ID · date · status (Accepted / Proposed / Superseded) · decision · reason · alternatives.  
Spec §3 decisions are accepted by default and not repeated here unless changed.

## D-001 · 2026-12-09 · Accepted
**Repo is the system's memory; chats are workspaces.** Private GitHub repo `arsojib/keep-notes-growth-engine`, local copy in `~/Works/Marketing Projects/keep-notes-growth-engine`, SSH remote via alias `github.com-personal`. Key docs mirrored to Claude Project "Keep Notes Growth".  
*Reason:* scheduled tasks and new chats have no memory of past chats.  
*Alternatives:* one long chat (rejected: context loss).

## D-002 · 2026-12-09 · Accepted
**App dev and growth stay separate; the product brief is the bridge.** App dev session maintains `docs/01-product-brief.md`; growth sends `PRODUCT_REQUESTS.md`.  
*Reason:* marketing needs verified facts, not source code; keeps claims honest.

## D-003 · 2026-12-09 · Accepted
**5 skills + 4 workflows instead of 7 agents + 9 skills + 7 commands** (plan A1).  
*Reason:* solo owner, one Claude; less to maintain.  
*Alternatives:* full spec structure.

## D-004 · 2026-12-09 · Accepted
**Weekly + monthly reports and event alerts; no daily report** (plan A2).

## D-005 · 2026-12-09 · Accepted
**Phase 2 default = Claude scheduled tasks + Supabase; VPS + n8n is fallback** (plan A5).  
*Reason:* likely £0, less upkeep. To verify: plan usage limits, Supabase free-tier limits.

## D-006 · 2026-12-09 · Accepted
**Phase 1 must ship a listing change and ≥4 videos; request funnel analytics events in Phase 1** (plan A3, A4).

## D-007 · 2026-12-09 · Accepted
**Focus 2–3 markets chosen from Play Console data; Middle East deferred until Arabic + RTL are verified** (plan A6).

## D-008 · 2026-12-09 · Accepted
**Add 3–5 direct Play rivals to the competitor set; treat paid ads as a test that may fail; decide on a website in Phase 1** (plan A7, A8, A9).

## D-009 · 2026-12-09 · Accepted
**Automate Play Console data from Phase 1 via the Play report bucket → Supabase.** A Google Cloud service account (view-only in Play Console) reads `gs://pubsite_prod_rev_…` (installs, ratings, crashes, store_performance by country and traffic source, reviews, subscriptions; financial only if granted). A scheduled Supabase Edge Function copies new monthly CSVs (UTF-16 → UTF-8) into Supabase tables. Claude reads Supabase, so cloud scheduled runs need no exports and no Mac. The service-account key lives only in Supabase secrets, entered by the owner.  
*Reason:* manual exports are the biggest friction; store_performance includes listing visitors, acquisitions and conversion.  
*Alternatives:* manual CSV exports (rejected: hassle); community Play Console MCP servers (local-only, key on the Mac, Developer API lacks install/store stats; may be added later for reviews/vitals in local sessions).  
*Effect on plan:* a minimal Supabase project (raw report tables only) moves from Phase 2 into Phase 1. Full schema stays in Phase 2. Supersedes the Phase 1 "Play Console exports (manual)" source.

## D-010 · 2026-12-09 · Accepted
**Rule:** the Supabase account currently connected to Claude belongs to another company. The growth engine must never read or write it.  
**Service account** lives in the existing Keep Notes Cloud project (`keep-notes-48ed7`) as a new, dedicated read-only account with no project roles; it does not reuse the release/CI service account.  
**Store (owner decision):** Phase 1 Play report import uses a new Supabase project in the **OyOy Soft Supabase account**, connected to Claude as a separate custom connector scoped to that project (`project_ref`). GitHub Actions route considered and declined by owner.  
*Reason:* the connected Supabase is not OyOy Soft's; owner prefers Supabase as the data store. Bucket ID `pubsite__rev_03389579663493515878` confirmed by owner as correct.

## D-011 · 2026-12-09 · Accepted
**Import function design.** Edge Function `play-report-import` with `verify_jwt=false` and its own check: header `x-cron-token` must match Vault secret `play_import_cron_token` (random, generated inside the DB, never seen by Claude or the owner). Data lands in schema `play` as generic rows (`data jsonb`) plus file registry; readable views are added after the real column names are seen. Only selected breakdowns are imported (installs overview/country, store performance country/traffic source, ratings overview/country, crashes overview/app version, reviews, subscriptions country). Financial sales/earnings zips skipped for now (RevenueCat is the planned revenue source).  
*Reason:* least secret handling, idempotent, small DB, no guessing of CSV headers.
