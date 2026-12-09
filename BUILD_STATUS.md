# Build status

**Last updated:** 2026-12-09 · **Phase:** 1 (Foundation), week 1 setup

## Done
- Repo live on GitHub (private) and in ~/Works/Marketing Projects, with spec, product brief, implementation plan, phase docs, architecture diagram, decision log, product requests
- Claude Project "Keep Notes Growth" set up with key docs
- Owner accepted plan adjustments A1–A9 (D-003 to D-008)
- Decided to automate Play data via report bucket → Supabase (D-009)

## In progress
- Google Cloud service account created: `play-reports-reader@keep-notes-48ed7.iam.gserviceaccount.com` (existing Keep Notes Cloud project, no project roles). Play Console invite pending confirmation

## Blocked / waiting on owner
- Bucket ID (`pubsite_prod_rev_…`) once the service account is invited
- Choose Play data store for Phase 1: GitHub Actions → repo (recommended) or OyOy Soft Supabase (D-010)
- Confirm bucket ID (given as `gs://pubsite__rev_03389579663493515878`, expected prefix `pubsite_prod_rev_`)
- RevenueCat revenue, Firebase retention, production release status, website decision, weekly video capacity
- Approve sending PR-001 to PR-003 to the app dev session

## Next
1. Build Play report import (Supabase tables + Edge Function), backfill 3–6 months
2. Create Google Sheets workbook
3. Write `evidence-rules` skill
4. Baseline report from imported data
5. Choose priority markets

## Data sources

| Source | Access | Status |
|---|---|---|
| Play listing (public) | Web | Available |
| Play report bucket | Service account → Supabase | Setup in progress |
| RevenueCat | Owner export | Waiting |
| Firebase Analytics | Owner export | Waiting |
| ASO Lab free tier | Web | Not yet checked |
| Google Trends | Web | Available |
