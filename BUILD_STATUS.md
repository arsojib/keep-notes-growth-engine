# Build status

**Last updated:** 2026-12-09 · **Phase:** 1 (Foundation), week 1 setup

## Done
- Repo live on GitHub (private) and in ~/Works/Marketing Projects, with spec, product brief, implementation plan, phase docs, architecture diagram, decision log, product requests
- Claude Project "Keep Notes Growth" set up with key docs
- Owner accepted plan adjustments A1–A9 (D-003 to D-008)
- Decided to automate Play data via report bucket → Supabase (D-009)

## In progress
- Supabase project connected: ref `ybwgrdlfkuczvytfvzqh`, connector `Supabase_KeepNotes` (verified empty, correct project)
- Bucket ID confirmed: `pubsite__rev_03389579663493515878`
- Google Cloud service account created: `play-reports-reader@keep-notes-48ed7.iam.gserviceaccount.com` (existing Keep Notes Cloud project, no project roles). Play Console invite pending confirmation

## Blocked / waiting on owner
- Bucket ID (`pubsite_prod_rev_…`) once the service account is invited
- Owner: paste service-account key into Supabase Edge Function secret `PLAY_SA_KEY_JSON` (dashboard only, never chat)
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
