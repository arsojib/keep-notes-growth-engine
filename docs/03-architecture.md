# Data-flow architecture

**Last updated:** 2026-12-09 23:15 (Play import built and scheduled; blocked on bucket access, first run 403)  
**Rule:** this diagram shows what runs **today**. Planned parts are dotted and marked with their phase. Update it whenever a source, tool, store, schedule or integration changes (see `CLAUDE.md`).

## Current: Phase 1 target (manual + semi-automated, £0)

```mermaid
flowchart LR
    subgraph sources ["Data sources"]
        playBucket[/"Play report bucket (gs://pubsite_prod_rev_...)"/]
        revenueCat[/"RevenueCat revenue export"/]
        firebase[/"Firebase Analytics (existing events)"/]
        publicWeb[/"Public web: Play listings, competitor sites, Trends, ASO Lab"/]
        productBrief[/"Product brief (from app dev session)"/]
    end

    subgraph brain ["Claude (Project: Keep Notes Growth)"]
        skills[["Skills: evidence-rules, competitor-intel, aso, reviews-and-content, growth-reporting"]]
        workflows[["Workflows: aso-audit, competitor-report, weekly review, monthly review"]]
    end

    ingest[["Edge Function play-report-import (pg_cron 06:17 UTC daily)"]]

    subgraph memory ["Memory"]
        repo[("GitHub repo: rules, decisions, reports, status")]
        sheets[("Google Sheets: keywords, competitors, reviews, content, experiments")]
        supabase[("Supabase play schema: installs, store performance, ratings, reviews, crashes, subscriptions")]
    end

    subgraph outputs ["Drafts"]
        listingDraft["Listing copy and experiment plan"]
        contentDraft["Video scripts, blog drafts"]
        reportOut["Weekly and monthly reports"]
        productReq["Product requests"]
    end

    owner{"Owner approves"}

    subgraph publish ["Published by owner"]
        playListing["Play listing / store experiment"]
        social["TikTok, Instagram, YouTube"]
        appDev["App dev session (new events, fixes)"]
    end

    playBucket -.->|"Service account, read-only (access pending)"| ingest
    ingest --> supabase
    supabase -.->|"Read metrics"| skills
    revenueCat & firebase & publicWeb & productBrief --> skills
    skills --> workflows
    workflows <-->|"Read and write"| sheets
    workflows <-->|"Read and write"| repo
    workflows --> listingDraft & contentDraft & reportOut & productReq
    listingDraft & contentDraft & productReq --> owner
    owner -->|"Yes"| playListing & social & appDev
    playListing & social -.->|"Results appear in next reports"| playBucket
    appDev -.->|"Updated brief after release"| productBrief

    style sources fill:#C2E5FF,stroke:#3DADFF
    style brain fill:#DCCCFF,stroke:#874FFF
    style memory fill:#FFECBD,stroke:#FFC943
    style outputs fill:#C6FAF6,stroke:#5AD8CC
    style publish fill:#CDF4D3,stroke:#66D575
    style owner fill:#FFE0C2,stroke:#FF9E42
```

## Planned: Phase 2 additions (not built)

```mermaid
flowchart LR
    sched(["Claude scheduled tasks (weekly, monthly, alerts)"])
    playApi[/"Play Developer API: reviews, listing"/]
    rcApi[/"RevenueCat API"/]
    supabase[("Supabase Postgres")]
    claude[["Claude skills"]]
    notify[/"Owner notification"/]
    fallback["Fallback only: VPS + n8n"]

    sched -.-> claude
    playApi -.-> supabase
    rcApi -.-> supabase
    supabase -.-> claude
    claude -.-> supabase
    claude -.-> notify
    fallback -.->|"if scheduled tasks prove insufficient"| sched
```

## Component register

| Component | Status | Phase | Notes |
|---|---|---|---|
| GitHub repo | Live | 1 | `arsojib/keep-notes-growth-engine` (private) |
| Claude Project "Keep Notes Growth" | Live | 1 | Holds spec, brief, plan, architecture |
| Google Sheets workbook | Not created | 1 | Created in Phase 1 sprint |
| Skills | Not built | 1 | See plan §4 |
| Play report bucket | Service account created (`play-reports-reader@keep-notes-48ed7.iam.gserviceaccount.com`, in the app's Cloud project, no project roles); bucket `pubsite__rev_03389579663493515878`; key stored as Edge secret. **First run 2026-12-09: 403 on list (access not active yet or bucket mismatch)** | 1 | D-009, D-010 |
| RevenueCat data | Owner export needed | 1 | Manual export |
| Firebase Analytics | Exists in app | 1 | Funnel events missing, see `PRODUCT_REQUESTS.md` |
| Scheduled tasks | Not set up | 2 | |
| Supabase (OyOy Soft account) | **Live**: project `ybwgrdlfkuczvytfvzqh`, connector **`Supabase_KeepNotes`**. Schema `play` (3 tables), Edge Function `play-report-import`, daily pg_cron job. See `supabase/README.md`. The connector named plain `Supabase` belongs to another company and must never be used | 1 (raw Play reports), 2 (full schema) | D-005, D-009, D-010 |
| Play Developer API / RevenueCat API | Not set up | 2 | Needs service account; secrets never in repo |
| AppTweak / Appfigures MCP | Not purchased | 3 | Needs business case |
