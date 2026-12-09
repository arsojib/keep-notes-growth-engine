# Keep Notes Growth Engine

App-growth intelligence system for **Keep Notes** (`com.oyoysoft.keepnotes`) by OyOy Soft.
Claude is the reasoning engine; this repo is its long-term memory.

**Goal:** profitable, retained users, not raw downloads.

## Start here

| File | What it is |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Working rules for every Claude session that touches this repo |
| [`docs/00-master-specification.md`](docs/00-master-specification.md) | Owner's master spec (source of truth for goals, rules, approvals) |
| [`docs/01-product-brief.md`](docs/01-product-brief.md) | Verified product facts from the app codebase. What marketing may and may not claim |
| [`docs/02-implementation-plan.md`](docs/02-implementation-plan.md) | How the spec is being implemented, and where it was adjusted (with reasons) |
| [`docs/03-architecture.md`](docs/03-architecture.md) | **Current data-flow architecture diagram** (kept up to date) |
| [`docs/phases/`](docs/phases/) | Phase 1, 2, 3 plans with tasks and exit criteria |
| [`BUILD_STATUS.md`](BUILD_STATUS.md) | What is done, in progress, blocked, next |
| [`DECISIONS.md`](DECISIONS.md) | Decision log (dated, numbered) |
| [`PRODUCT_REQUESTS.md`](PRODUCT_REQUESTS.md) | Requests from marketing to the app development session |
| [`CHANGELOG.md`](CHANGELOG.md) | Change history of this repo |

## Layout

```text
docs/         spec, product brief, plan, architecture, phases
skills/       Claude skills (Phase 1 build)
workflows/    repeatable task prompts (weekly review, ASO audit, ...)
templates/    report templates
data/         CSV registers (sources, competitors, keywords, experiments)
reports/      generated reports, dated (YYYY-MM-DD-<type>.md)
```

## Where things live

- **This repo:** rules, skills, workflows, decisions, reports (version-controlled).
- **Google Sheets (Phase 1) → Supabase/Postgres (Phase 2):** structured data that changes often.
- **Claude Project "Keep Notes Growth":** copies of the spec, product brief, plan and architecture, so any chat has the context.
- **App repo (separate):** Keep Notes source code. Marketing never edits it; it sends requests via `PRODUCT_REQUESTS.md`.

## Git remote

```
git@github.com-personal:arsojib/keep-notes-growth-engine.git
```
