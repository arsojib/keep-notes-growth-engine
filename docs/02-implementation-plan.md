# Implementation plan

**Status:** Adjustments A1–A9 accepted by owner 2026-12-09 (D-003 to D-008). Play data automation brought into Phase 1 (D-009). Phase 1 not started.  
**Last updated:** 2026-12-09  
**Inputs:** `00-master-specification.md` (owner), `01-product-brief.md` (app codebase, 2026-12-09)

The master spec stays the source of truth for goals, evidence rules, approvals and budget. This document records **how** it is implemented and the **adjustments** Claude proposed. Each adjustment is also logged in `DECISIONS.md`.

---

## 1. Adjustments to the master spec

| # | Spec says | Plan does | Why |
|---|---|---|---|
| A1 | 7 agents + 9 skills + 7 commands | **5 skills** + 4 workflows to start; split only when a skill gets too big | Solo owner. One Claude plays every role; a "director" handing off to six agents adds files, not capability. |
| A2 | Daily intelligence report | **Weekly review + monthly review + alerts** only when something important happens | A notes-app category rarely changes daily. Daily runs would mostly report "nothing new" and burn usage limits. Spec §11 itself forbids manufactured daily insights. |
| A3 | Phase 1 delivers documents | Phase 1 must also **ship**: one listing change (or store listing experiment) live and 4–6 videos published | Measured results beat reports. |
| A4 | App event instrumentation in measurement framework (no phase) | **Request missing events in Phase 1** (see `PRODUCT_REQUESTS.md`) | Retention/profit questions cannot be answered without them, and lost data cannot be recovered. |
| A5 | Phase 2: VPS + n8n + self-hosted PostgreSQL | **Default: Claude scheduled tasks + Supabase (managed Postgres, free tier)**. VPS + n8n only if those prove insufficient | Likely ~£0 instead of £15–50/month, less to maintain. Verify Claude plan usage limits and Supabase free-tier limits first. |
| A6 | Markets: Global, UK, US, Europe, Middle East | **Pick 2–3 markets from Play Console country data** in Phase 1. Middle East deferred | Middle East needs Arabic; RTL is untested (brief §9). Existing de/es/ja/nl translations are unreviewed. |
| A7 | Competitors: Google Keep, OneNote, ColorNote, Notion, Simplenote | Keep as **benchmarks**, add **3–5 direct rivals** that rank next to Keep Notes for "notes"/"notepad" on Play | Big apps are not who we fight for keyword rank. |
| A8 | Paid acquisition as Phase 3 capability | Treat as **an experiment that may fail**, with stop-loss | Free notes app vs. preinstalled Google Keep; CPI may exceed revenue per user. |
| A9 | Website "if available" | **Decide in Phase 1** whether to build a simple site | SEO takes months; the blog channel depends on it. |

## 2. What the product brief changes

Facts from `01-product-brief.md` that shape the growth work:

1. **Revenue today is IAP only.** Ads are off in the Play build (AdMob not approved). Profitability = net Pro revenue (Monthly, Yearly, Lifetime via RevenueCat). Ad revenue becomes a line item only after ads ship.
2. **Release state.** 3.2.1 is on the internal track; production date unverified. Marketing must describe what production users get. BF-32 (stale "Coming soon" copy on the Pro page) ships in the next release, so don't drive paid traffic to the Pro page before it does.
3. **Measurement gaps.** Existing events: `note_created`, `folder_created`, `ocr_used`, `voice_recorded`, `backup_done`, `restore_done`, `app_lock_enabled`, `checklist_item_done`, `drawing_shared`. Missing for the funnel: `paywall_viewed`, purchase events (RevenueCat has the purchase data), `checklist_created`, `reminder_created`, `photo_attached`, `pdf_exported`. `first_open` is collected automatically by Firebase.
4. **Verified differentiators** (safe to market): no account or sign-in; works fully offline; **app lock and AES-256 locked notes are free**; on-device text scan (OCR); backups and sync stay in the user's own Google Drive with no Keep Notes server; rich notes (checklists, photos, sketches, voice in one note); widgets; PDF/Markdown/image export.
5. **Must not claim:** encrypted sync (sync files are plain JSON in Drive), accounts, iOS/web/desktop, collaboration, version history, document scanner, ad-free Free tier once ads ship.
6. **No in-app review prompt.** Ratings growth is a known ASO lever; logged as a product request.
7. **Localisation exists** (de, es, ja, nl) but is unreviewed. ASO localisation needs native review before it is a strength.

## 3. Tool stack by phase

| Need | Phase 1 (£0) | Phase 2 (only if needed) | Phase 3 (only with a business case) |
|---|---|---|---|
| Reasoning | Claude (Project "Keep Notes Growth") | Claude scheduled tasks | Claude API only if unattended calls are a proven bottleneck |
| Store data | **Play report bucket → Supabase (D-009)**: installs, ratings, crashes, store performance, reviews, subscriptions | Play Developer API (latest reviews, listing read) | — |
| Keywords | ASO Lab free tier, Google Trends, Play search | Keyword history in DB | AppTweak / Appfigures (both have Claude MCP connectors) |
| Revenue | RevenueCat dashboard export, Play Console | RevenueCat API | — |
| App analytics | Firebase Analytics (exists) | BigQuery export if needed | Attribution service if needed |
| Storage | Google Sheets + this repo + **minimal Supabase (raw Play reports, D-009)** | Supabase full schema | — |
| Content | Canva/CapCut free, TikTok/Meta/YouTube Studio | Scheduler free tier | Metricool / template video |
| Diagrams/creatives | Figma (connected) | — | — |

## 4. Skills (Phase 1 build)

| Skill | Covers spec skills |
|---|---|
| `evidence-rules` | research-verification. Shared rules every other skill loads |
| `competitor-intel` | market-research, competitor-intelligence |
| `aso` | aso-keyword-research, aso-listing-optimisation |
| `reviews-and-content` | review-analysis, content-strategy |
| `growth-reporting` | growth-reporting, profitability-analysis |

Workflows (repeatable prompts in `workflows/`): `aso-audit`, `competitor-report`, `weekly-growth-review`, `monthly-business-review`. `content-plan` and `review-analysis` run inside the weekly review until volume justifies splitting.

Skills are written in this repo first, then saved as Claude account skills so every chat and scheduled task can use them.

## 5. Working model

- **Claude Project "Keep Notes Growth"** holds spec, brief, plan and architecture as project knowledge. One chat per task.
- **This repo** is the memory: every session reads `BUILD_STATUS.md` and ends by updating it.
- **App development session** stays separate. It refreshes `01-product-brief.md` after each release and receives `PRODUCT_REQUESTS.md`.
- **Owner approval** for everything in spec §8.2.

## 6. Owner inputs needed for Phase 1

1. One-time Google Cloud + Play Console setup for automatic report access (D-009). No recurring exports.
2. RevenueCat (or Play) revenue for the same period: net revenue by product and country, trials, conversions, refunds.
3. Firebase Analytics: active users and retention (D1/D7/D30) if available.
4. Production release status of 3.2.x.
5. Website: exists / build one / not now.
6. Realistic content capacity: how many short videos per week you can film.
