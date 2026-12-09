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

## D-003 · 2026-12-09 · Proposed
**5 skills + 4 workflows instead of 7 agents + 9 skills + 7 commands** (plan A1).  
*Reason:* solo owner, one Claude; less to maintain.  
*Alternatives:* full spec structure.

## D-004 · 2026-12-09 · Proposed
**Weekly + monthly reports and event alerts; no daily report** (plan A2).

## D-005 · 2026-12-09 · Proposed
**Phase 2 default = Claude scheduled tasks + Supabase; VPS + n8n is fallback** (plan A5).  
*Reason:* likely £0, less upkeep. To verify: plan usage limits, Supabase free-tier limits.

## D-006 · 2026-12-09 · Proposed
**Phase 1 must ship a listing change and ≥4 videos; request funnel analytics events in Phase 1** (plan A3, A4).

## D-007 · 2026-12-09 · Proposed
**Focus 2–3 markets chosen from Play Console data; Middle East deferred until Arabic + RTL are verified** (plan A6).

## D-008 · 2026-12-09 · Proposed
**Add 3–5 direct Play rivals to the competitor set; treat paid ads as a test that may fail; decide on a website in Phase 1** (plan A7, A8, A9).
