# Phase 1: Foundation (research, strategy, first shipped changes)

**Status:** Not started  
**Target:** 3–4 weeks · £0 additional cost · no VPS · no Claude API

## Goal
An evidence-backed baseline of where Keep Notes stands (store, competitors, keywords, reviews, revenue), working skills and workflows, and **the first real changes shipped**.

## Sprint plan

### Week 1: Baseline
- [ ] Owner: Google Cloud project + service account; invite it in Play Console (view-only); send bucket ID (D-009)
- [ ] Supabase project `keep-notes-growth` with raw report tables; Edge Function copies Play report CSVs daily; owner stores the key as a Supabase secret
- [ ] Backfill the last 3–6 months of reports
- [ ] Owner provides: RevenueCat export, Firebase retention, production release status, website decision, video capacity
- [ ] Create Google Sheets workbook: `sources`, `competitors`, `keywords`, `reviews`, `content`, `experiments`, `metrics`
- [ ] Write skill `evidence-rules`
- [ ] Baseline report: traffic, conversion, installs by country, revenue, retention, rating, with date range and definitions. Unavailable = "unavailable"
- [ ] Choose 2–3 priority markets from country data (A6)
- [ ] Send `PRODUCT_REQUESTS.md` items PR-001 to PR-003 to the app dev session

### Week 2: Competitors and ASO
- [ ] Write skills `competitor-intel` and `aso`
- [ ] Competitor sheet: 5 benchmarks + 3–5 direct Play rivals, each with listing snapshot, rating, pricing, review themes, source URLs and dates
- [ ] Keyword sheet: validate spec hypotheses (spec §4 Workflow C) per priority market; label every score as estimate + source
- [ ] ASO audit of current listing (title, short/full description, screenshots, localisations)
- [ ] Draft new listing + Store Listing Experiment plan → **owner approval**

### Week 3: Reviews and content
- [ ] Write skill `reviews-and-content`
- [ ] Review-theme report (own app + top competitors' 1–3★ reviews)
- [ ] Content pillars + 4-week calendar sized to owner's real capacity
- [ ] 6 video scripts (hook, shots, caption) based only on brief §2 features → **owner films and posts**
- [ ] Website decision → if yes, plan 3 cornerstone pages

### Week 4: Reporting and review
- [ ] Write skill `growth-reporting` (incl. profitability definitions, spec §5.2)
- [ ] Workflows: `aso-audit`, `competitor-report`, `weekly-growth-review`, `monthly-business-review`
- [ ] First weekly growth review
- [ ] Experiment backlog with hypotheses, metrics, guardrails
- [ ] Save skills as Claude account skills; write `OPERATIONS_GUIDE.md`
- [ ] Phase 1 report + recommendation on Phase 2

## Deliverables
Skills (5), workflows (4), templates, source register, competitor sheet, keyword sheet, review-theme report, content calendar, experiment backlog, baseline report, `OPERATIONS_GUIDE.md`, updated `BUILD_STATUS.md` and architecture diagram.

## Exit criteria
- [ ] Skills usable and saved to the account
- [ ] All findings have source URL + dates
- [ ] Competitor and keyword sheets have an evidence-backed baseline
- [ ] Owner understands which acquisition and revenue data exists and which is missing
- [ ] First weekly review produced
- [ ] **At least one listing change or store experiment live (A3)**
- [ ] **At least 4 videos published (A3)**
- [ ] Funnel analytics events requested from app dev (A4)
- [ ] Manual steps and data gaps documented
