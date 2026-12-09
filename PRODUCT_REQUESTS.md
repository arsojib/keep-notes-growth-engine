# Product requests (growth → app development)

Requests from the growth engine to the Keep Notes app dev session. Each needs owner approval before implementation (spec §8.2: app changes and analytics changes). Privacy rule stands: no note content, titles, folder/tag names or scanned text in analytics.

| ID | Date | Request | Why (growth) | Priority | Status |
|---|---|---|---|---|---|
| PR-001 | 2026-12-09 | Add funnel events: `paywall_viewed` (with `source` = which Pro prompt), `purchase_started`, `purchase_completed` (`plan` = monthly/yearly/lifetime, no price/PII), `trial_started` | Can't measure Pro conversion per entry point or per acquisition channel without them. RevenueCat has purchases but not the paywall funnel | High | Proposed |
| PR-002 | 2026-12-09 | Add usage events: `checklist_created`, `reminder_created`, `photo_attached`, `pdf_exported`, `widget_added` | Activation definition and feature-led content need to know which features retained users actually use | Medium | Proposed |
| PR-003 | 2026-12-09 | In-app review prompt (Play In-App Review API) after a positive moment (e.g. 5th note, first successful backup), never after errors | Rating and review volume are ASO ranking and conversion factors; brief §3 says not built | High | Proposed |
| PR-004 | 2026-12-09 | Ship BF-32 fix (stale "Coming soon" Pro copy) before any paid traffic to the Pro page | Copy undersells Pro and contradicts shipped features | High | Fixed on `work`, awaiting release |
| PR-005 | 2026-12-09 | Native-speaker review of de/es/ja/nl strings before using them in localised store listings | Unreviewed translations risk poor conversion in those markets | Low (until markets chosen) | Proposed |
