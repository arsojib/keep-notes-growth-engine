# Keep Notes App Growth Engine
## Master Project Specification and Autonomous Implementation Brief

**Document purpose:** This is the source-of-truth project brief for Claude. Give this document to Claude and ask it to act as the technical architect, growth strategist, and implementation lead for the Keep Notes App Growth Engine.

**Project owner:** Solo app developer / OyOy Soft  
**Primary product:** Keep Notes for Android  
**Google Play package:** `com.oyoysoft.keepnotes`  
**Google Play listing:** https://play.google.com/store/apps/details?id=com.oyoysoft.keepnotes  
**Primary platform:** Android / Google Play  
**Primary objective:** Increase profitable, sustainable user acquisition and long-term app revenue—not simply maximise downloads.

---

# 1. Instructions to Claude

You are responsible for turning this specification into a working, maintainable app-growth intelligence system.

Do not merely describe what could be built. Inspect the available environment and tools, create the project artifacts, configure the workflows where authorised, test them, document the result, and maintain a clear list of remaining manual steps.

## 1.1 How to work

1. Read this entire document before proposing an implementation.
2. Treat the three phases as a staged roadmap. **Implement Phase 1 first. Do not build Phase 2 or Phase 3 infrastructure prematurely.**
3. Before using any external service, check its current official documentation, pricing, free-tier limits, API access, terms and relevant data policies.
4. Prefer free tools, existing subscriptions and official data sources.
5. Do not assume that a Claude Pro subscription includes API access. Claude API usage is separate unless current official plan documentation explicitly says otherwise.
6. Do not assume Claude Cowork can be invoked as a normal API from an automation platform. Design around supported Cowork capabilities, or clearly identify when a separate API is required.
7. Never invent app metrics, keyword volumes, competitor facts, prices, API capabilities or research findings. Mark unavailable data as unavailable.
8. Distinguish measured facts, estimates, hypotheses and recommendations.
9. Preserve source URLs, access dates, collection dates, country, platform and methodology for research findings.
10. Ask the owner only for decisions or credentials that are genuinely required. Do not repeatedly ask questions already answered in this brief.
11. Use safe defaults and keep workflows read-only until the owner approves actions that modify public content, spend money, contact people or change the app.
12. Build small, testable components. Avoid unnecessary complexity, duplicated tools and premature microservices.
13. At the end of each work session, report what was built, what was tested, what failed, what needs owner input and the next recommended task.

## 1.2 First response expected from Claude

After reading this document:

- Summarise the architecture and staged approach in your own words.
- Inspect the available Claude environment, installed plugins, skills, connectors and file capabilities.
- Check current official Claude plugin/skills/Cowork documentation before generating Claude-specific plugin files.
- Identify any missing access or credentials without requesting secrets in chat.
- Start Phase 1 implementation immediately where possible.
- Produce a `BUILD_STATUS.md` with completed, in-progress, blocked and next tasks.
- Do not ask the owner to choose between architectures already decided in this document.

---

# 2. Business context

The owner is a solo app developer and operates under the OyOy Soft name. The first use case is the Android app Keep Notes.

The app's publicly described proposition includes note-taking, checklists, sketches/drawings, reminders, photos, folders/tags/colours, search and sharing/export features. The app is free with advertising and in-app purchases. The Pro offering has been described as including an ad-free experience and additional or expanded capabilities.

**Important:** These are product-positioning inputs, not a verified specification of the current production build. Before using any feature, privacy or monetisation claim in public marketing, verify it against the current app build, Play listing, Data safety form and actual implementation.

The app has previously been observed on Google Play with 10K+ downloads and a rating around 4.3–4.4. These are historical observations only. Fetch the current public listing and Play Console data before using any current figures.

## 2.1 Business goal

Build a repeatable system that helps answer:

- Which users and markets are most valuable?
- Which acquisition channels bring users who remain engaged?
- Which search terms can attract relevant users?
- How does Keep Notes compare with competing apps?
- What do users complain about or request?
- Which product improvements could improve retention or monetisation?
- Which content topics generate qualified visits and installs?
- Which growth experiments are worth running next?
- Is paid acquisition profitable after considering revenue, fees and retention?

## 2.2 Success principle

Optimise for **profitable retained users**, not vanity metrics.

Downloads, impressions, views and followers are diagnostic metrics. They are not the final objective.

---

# 3. Decisions and constraints

These are the current project decisions. Do not silently change them.

| Area | Decision |
|---|---|
| Initial product | Keep Notes by OyOy Soft |
| Store/platform | Google Play / Android |
| Markets of interest | Global, UK, US, Europe and Middle East |
| Main reasoning assistant | Claude Pro / Cowork initially |
| AI API | Avoid initially; introduce only when justified |
| Initial hosting | No VPS in Phase 1 |
| Phase 2 hosting | Small VPS when always-on automation is needed |
| Initial data store | Google Sheets and organised project files |
| Later database | PostgreSQL |
| Later workflow automation | n8n, preferably self-hosted where appropriate |
| Notifications | Telegram bot or another low-cost channel |
| Autonomy | Mostly autonomous research and drafting; owner approval for consequential actions |
| Reporting | Daily concise intelligence + weekly review + monthly strategy |
| Budget approach | Spend progressively; verify actual prices before subscribing |
| Initial implementation | Build specifically for Keep Notes, not a multi-tenant SaaS |

## 3.1 Budget guardrails

These are planning envelopes for additional costs, excluding the owner's existing Claude Pro subscription. They are not supplier quotes or guaranteed costs.

- **Phase 1:** Target £0 additional recurring cost.
- **Phase 2:** Target approximately £15–£50/month.
- **Phase 3:** Target approximately £50–£150/month, only where business value is demonstrated.

Do not spend the full budget just because it is available. Recommend the smallest set of tools that solves a proven problem.

---

# 4. Three-phase roadmap

## Phase 1 — Foundation: free research and strategy

**Target duration:** Approximately 2–4 weeks.  
**Cost target:** £0 additional recurring spend.  
**Hosting:** No VPS.  
**AI:** Existing Claude Pro/Cowork subscription, within its usage limits.

### Objective

Build the research system, agent instructions, reusable skills, reporting templates and baseline measurement process. Use free sources and manual or semi-automated collection.

### Preferred tools

| Tool | Purpose | Initial approach |
|---|---|---|
| Claude Pro / Cowork | Main reasoning, research, synthesis and task execution | Existing subscription |
| Google Play Console | Store listing performance, acquisition and conversion | Free first-party source |
| ASO Lab | Initial Google Play keyword and competitor exploration | Free tier; validate methodology |
| Google Trends | Search-interest patterns | Free |
| Google Sheets | Structured research and reporting | Free tier |
| Google Search Console | Website search performance, once a site is verified | Free |
| Meta Business Suite | Facebook/Instagram publishing and insights | Free |
| TikTok Studio | TikTok publishing and insights | Free |
| YouTube Studio | YouTube publishing and insights | Free |
| Canva / CapCut | Basic creative production | Free tiers |

Free-tier limits and features can change. Verify official terms before relying on them. Do not claim estimated keyword difficulty or trend indices are actual search volume.

### Phase 1 agents

1. **Growth Director** — orchestrates work, prioritises opportunities and produces the final action plan.
2. **Market Researcher** — investigates user needs, category trends and market opportunities.
3. **Competitor Analyst** — tracks competing apps, positioning, feature changes, pricing and reviews.
4. **ASO Specialist** — researches store keywords, listing quality, localisation and conversion opportunities.
5. **Review Analyst** — analyses user reviews and extracts recurring problems and feature requests.
6. **Content Strategist** — plans useful short-form videos, social content and blog topics.
7. **Growth Analyst** — interprets acquisition, engagement, retention and revenue data.

These can be implemented as Claude subagents, skills or other supported Claude project/plugin structures. Use the current official Anthropic format rather than assuming a folder convention.

### Phase 1 reusable skills

- `research-verification`
- `market-research`
- `competitor-intelligence`
- `aso-keyword-research`
- `aso-listing-optimisation`
- `review-analysis`
- `content-strategy`
- `profitability-analysis`
- `growth-reporting`

### Phase 1 commands / repeatable tasks

Use the supported command/skill mechanism available in the current Claude environment. Desired task names:

- `/daily-intelligence`
- `/competitor-report`
- `/aso-audit`
- `/review-analysis`
- `/content-plan`
- `/weekly-growth-review`
- `/monthly-business-review`

If slash commands are not supported in the chosen Claude surface, implement equivalent named skills or documented task prompts.

### Phase 1 workflows

#### Workflow A — Daily intelligence

1. Check configured research sources.
2. Look for relevant competitor, category, review, search and content developments.
3. Record only findings with a source and date.
4. Deduplicate against previous findings.
5. Score relevance and confidence.
6. Ask the Growth Director to summarise the most important findings.
7. Produce a concise report with recommended actions.
8. Do not publish, message third parties or spend money.

#### Workflow B — Competitor report

Initial benchmark set (not exhaustive):

- Google Keep
- Microsoft OneNote
- ColorNote
- Notion
- Simplenote

For each competitor, compare:

- Target users and positioning
- Main use cases and differentiators
- Store title, short description and full description
- Screenshots, icon and feature graphic
- Ratings and review themes
- Pricing and monetisation where verifiable
- Recently introduced features, if dated evidence exists
- Localisation and country differences
- Strengths, weaknesses and possible opportunities for Keep Notes

Do not treat competitors as identical products. Explain differences in audience and product scope.

#### Workflow C — ASO audit

1. Inspect the current Google Play listing.
2. Record current title, short description, full description, screenshots and localisation.
3. Research relevant keyword themes.
4. Separate exact measured data from third-party estimates.
5. Identify keyword intent and relevance to actual app functionality.
6. Review competitor listing language.
7. Propose changes with expected benefit, risk and evidence.
8. Create draft listing copy only.
9. Require owner approval before publishing changes or starting a Play Console experiment.

Initial keyword hypotheses to validate:

- Core: notes app, notebook app, notepad
- Functional: checklist app, reminder notes, drawing notes
- Differentiation: offline notes app, notes without account
- Long-tail: simple notebook for Android, notes with photos and checklists

Do not assert that the app is private, encrypted, fully offline or account-free unless verified against the current implementation and disclosures.

#### Workflow D — Review analysis

1. Collect reviews from legitimate accessible sources.
2. Keep review text, date, country, rating and source where available.
3. Remove or avoid storing personal data not needed for analysis.
4. Categorise positive themes, bugs, feature requests, usability issues and pricing concerns.
5. Identify recurring themes and their frequency.
6. Provide representative short excerpts only where permitted.
7. Recommend product or support actions.
8. Never post developer replies automatically.

#### Workflow E — Content strategy

Develop content pillars:

- Everyday note-taking problems and solutions
- Demonstrations of verified Keep Notes features
- Simple productivity and organisation tips
- Comparisons that are fair, accurate and not misleading
- Tutorials and use-case demonstrations

Initial target: approximately 3–5 quality short videos per week only if the owner can sustain that cadence. Quality and learning matter more than volume.

Possible blog themes:

- Best simple note-taking apps for Android
- Organising notes on Android
- Digital notebook versus paper notebook
- How to manage checklists and reminders
- Alternatives to complex productivity apps

Do not mass-produce thin AI content. Every public claim must be checked.

#### Workflow F — Baseline business report

Collect, where available:

- Store listing visitors / unique store listing visitors
- Store listing acquisitions and conversion
- Installs and first opens
- Country and acquisition source
- Retention and engagement
- Ad revenue
- Net in-app purchase revenue
- Refunds and relevant platform deductions
- Crash/quality indicators

Record the date range, timezone, definitions and data source. If a metric is unavailable, report it as unavailable rather than estimating it.

### Phase 1 deliverables

- Claude project/plugin assets in the currently supported format.
- Agent definitions and skills.
- A source register.
- Competitor comparison sheet.
- Keyword research sheet.
- Review-theme report.
- Content calendar.
- Growth experiment backlog.
- Baseline performance report.
- `BUILD_STATUS.md` and `OPERATIONS_GUIDE.md`.

### Phase 1 exit criteria

Do not move to Phase 2 until:

- The agent roles and skills are usable.
- Research findings have source URLs and dates.
- Competitor and keyword sheets have an initial evidence-backed baseline.
- The owner has a clear understanding of current acquisition and monetisation data availability.
- A first weekly growth review has been generated.
- Manual steps and data gaps are documented.

---

## Phase 2 — Automation: always-on collection and reporting

**Target timing:** After Phase 1 exit criteria are met.  
**Target duration:** Approximately 4–8 weeks.  
**Additional cost target:** Approximately £15–£50/month, subject to actual pricing.

### Objective

Automate repeatable collection, storage, scheduling, alerts and reporting. Keep Claude Pro/Cowork as the primary reasoning interface where practical.

### Candidate components

| Component | Purpose | When required |
|---|---|---|
| Small VPS | Always-on hosting | When scheduled jobs must run independently |
| n8n Community Edition | Workflow orchestration | When multiple workflows need reliable scheduling |
| PostgreSQL | Persistent structured data | When Sheets are no longer sufficient |
| Python scripts | Data collection, cleaning and calculations | For sources/APIs requiring custom processing |
| Telegram Bot | Alerts and daily reports | When owner wants push notifications |
| Firebase / Google Analytics | App engagement measurement | If current analytics are insufficient |
| Google Play Developer APIs | Supported Play data/actions | Only where the exact API supports the needed data |

Check n8n's current license and allowed use. Check VPS provider pricing, backups, region, security and resource limits. Start with a small instance and upgrade only when resource metrics justify it.

### Proposed Phase 2 architecture

Research sources → n8n schedules → Python collectors / supported APIs → validation and deduplication → PostgreSQL → Claude analysis through a supported workflow → reports / Telegram / Sheets.

**Integration constraint:** Claude Pro is not an API credential. Do not attempt to automate a consumer subscription through unsupported browser scripting or pretend the subscription provides API calls. If unattended model calls are required, evaluate Claude API or another supported model endpoint, estimate usage cost and ask the owner before enabling paid usage.

### Phase 2 data model

Start with a small relational schema. Avoid overengineering.

Suggested tables:

- `sources` — source name, URL, type, access method, terms notes
- `research_runs` — workflow name, started/finished time, status
- `research_findings` — title, summary, source, observed date, collected date, country, confidence, evidence type
- `competitors` — app name, package/store URL, category, notes
- `competitor_snapshots` — competitor, snapshot date, listing fields, rating and review count when available
- `keywords` — keyword, country, language, intent, relevance
- `keyword_observations` — keyword, source, observed date, rank/score/metric and methodology
- `reviews` — source ID, rating, review date, country, text only where permitted and necessary
- `review_themes` — theme, sentiment, frequency, associated review IDs
- `content_ideas` — topic, format, platform, status, evidence and priority
- `content_results` — published content ID, date, views, engagement, clicks and attributable installs where available
- `experiments` — hypothesis, audience, change, metric, start/end dates, status and result
- `app_metrics` — date, country, source, metric name, value, definition and source
- `revenue_metrics` — date/cohort/country/source, ad revenue, net IAP revenue and currency

Use migrations and backups. Store secrets in environment variables or a secrets manager, never in source code, Sheets or agent prompts.

### Phase 2 workflows

1. Scheduled daily source checks.
2. Competitor snapshot collection.
3. Review ingestion and categorisation.
4. Keyword observation history.
5. Daily report generation.
6. Weekly growth review.
7. App performance import.
8. Telegram alerts for high-priority events.
9. Data quality checks and failure notifications.

### Reliability requirements

- Retries with limits and exponential backoff where appropriate.
- Rate limiting and respectful collection.
- Deduplication and idempotent jobs.
- Logs for every workflow.
- Clear failure notifications.
- Backups and a tested restore procedure.
- Timezone consistency (store timestamps in UTC; display owner-local time).
- Data retention policy and deletion process.
- No scraping that violates source terms or bypasses access controls.

### Phase 2 exit criteria

- Scheduled workflows run reliably.
- Failed jobs are visible and recoverable.
- Historical data is retained and queryable.
- Reports link to underlying evidence.
- Backups and restore have been tested.
- Owner can review and approve recommendations.
- Running costs are measured and remain within the agreed budget.

---

## Phase 3 — Premium intelligence and scalable growth

**Target timing:** Only after Phase 2 is stable and data shows where premium tools add value.  
**Additional cost target:** Approximately £50–£150/month, not a commitment to spend all of it.

### Objective

Improve the quality of market intelligence, SEO, content production and profitability decisions with selected premium services.

### Candidate paid tools

| Tool | Main value | Purchase trigger |
|---|---|---|
| AppTweak or a comparable ASO platform | Deeper keyword, visibility and competitor intelligence | Free ASO data is insufficient for decisions |
| Ahrefs or a comparable SEO platform | Website keyword, backlink and content research | Website SEO is an active acquisition channel |
| Metricool paid tier or equivalent | Cross-platform scheduling and analytics | Social volume exceeds free-tier limits |
| Creatomate or equivalent | Template-based video generation | Proven video formats need repeatable production |
| Claude API | Unattended AI analysis inside backend workflows | Cowork is a genuine automation bottleneck |
| Additional analytics/attribution service | Better source and cohort attribution | Current analytics cannot answer acquisition profitability questions |

Verify current prices, limits, API availability, cancellation terms and data rights before recommending a purchase. Do not buy overlapping tools simultaneously.

### Purchase decision framework

For each paid tool, Claude must prepare a one-page business case:

- What decision or workflow does it improve?
- What is missing from the current free stack?
- What evidence shows the gap matters?
- What is the monthly and annual cost?
- What setup and maintenance time is required?
- What measurable outcome would justify the cost?
- What free alternative was considered?
- What is the exit/cancellation plan?

Only recommend purchase when expected value is credible and the owner approves.

### Phase 3 capabilities

- More advanced ASO keyword opportunity analysis.
- Competitor visibility and change monitoring.
- Website SEO and backlink opportunity research.
- Reusable video production workflows.
- Better source/campaign/cohort analysis.
- Country-level acquisition strategy.
- Experiment prioritisation based on expected impact and confidence.
- Product feedback intelligence.
- More automated executive reporting.

### Phase 3 exit criteria

- Paid tools are actively used and their value is reviewed.
- Growth decisions are based on measured cohorts and evidence.
- Experiments have clear hypotheses and success metrics.
- Paid acquisition is not scaled without reliable attribution and unit economics.
- The owner can stop any subscription without losing core business data.

---

# 5. Measurement and profitability framework

The Growth Engine must distinguish acquisition volume from business value.

## 5.1 Core metrics

- Store listing impressions / visitors / unique visitors, using the exact current Play Console definitions.
- Store listing conversion rate.
- First-time installers / acquisitions.
- First opens.
- Activation events.
- Day 1, Day 7 and Day 30 retention, where available and correctly defined.
- Active users.
- Ad impressions and net ad revenue.
- Net in-app purchase revenue.
- Refunds.
- Revenue per user / cohort.
- Acquisition cost.
- Return on ad spend.
- Contribution margin.

## 5.2 Financial definitions

Use consistent definitions and currency.

**Net cohort revenue** = attributable net advertising revenue + net in-app purchase revenue.

**CAC** = attributable acquisition spend ÷ acquired users.

**ROAS** = attributable revenue ÷ advertising spend.

**Contribution after acquisition** = cohort revenue − acquisition spend − relevant variable costs.

**LTV** must specify its observation window and modelling assumptions. Do not present a short-window revenue figure as lifetime value.

Do not mix gross IAP sales with net advertising revenue. Account for refunds, taxes, platform fees and currency conversion where data is available.

## 5.3 App event instrumentation

Potential events to consider, subject to product implementation and privacy review:

- `first_open`
- `note_created`
- `checklist_created`
- `reminder_created`
- `drawing_created`
- `photo_attached`
- `pdf_exported`
- `paywall_viewed`
- `purchase_completed`
- `ad_impression`

Do not collect note contents, photos, reminder text or other personal content for growth analytics. Prefer minimal, pseudonymous event data and aggregated reporting. Review consent, disclosures, Google Play policies and applicable privacy laws before adding or changing analytics.

---

# 6. Growth strategy

Initial effort allocation is a hypothesis, not a fixed rule:

- ASO and organic Play discovery: approximately 40%
- Short-form video: approximately 25%
- Website SEO/content: approximately 20%
- Paid acquisition experiments: approximately 15%

Adjust based on evidence and available time.

## 6.1 ASO

- Prioritise relevant keywords with plausible user intent.
- Match listing claims to real functionality.
- Improve screenshots and listing clarity.
- Consider localisation where demand and product support justify it.
- Use Play Console store listing experiments where available.
- Change one major variable at a time where possible.
- Measure conversion and downstream user quality, not only listing clicks.

## 6.2 Short-form video

Test several repeatable formats:

- Problem → solution demonstrations.
- Feature walkthroughs.
- Note organisation tutorials.
- Realistic daily use cases.
- Honest comparisons and alternatives.
- Productivity tips.

Record hook, format, duration, platform, publish date, views, watch time/retention where available, engagement, clicks and installs where attributable.

## 6.3 Website and SEO

If a website is available or created:

- Publish useful, original pages.
- Verify the site in Search Console.
- Build topic clusters around real user needs.
- Use internal links to relevant app pages.
- Avoid thin AI-generated pages and misleading competitor comparisons.
- Track organic clicks and app-store referral outcomes where possible.

## 6.4 Paid acquisition

Do not begin with large ad spend.

Before testing paid campaigns:

1. Verify analytics and attribution.
2. Understand activation and retention.
3. Estimate net revenue by country/cohort.
4. Define a small test budget and stop-loss.
5. Set a measurable hypothesis.
6. Review cohort quality, not just CPI.
7. Stop campaigns that fail the agreed criteria.

---

# 7. Research quality and evidence rules

Every research record should contain, where possible:

- Finding ID
- Topic/category
- Claim or observation
- Source name
- Exact source URL
- Published date (if available)
- Observed date
- Collected date
- Country and language
- Data type: measured / estimated / inferred / hypothesis
- Methodology
- Confidence: high / medium / low
- Relevant business implication
- Recommended next action

## 7.1 Evidence hierarchy

Prefer:

1. Official first-party data from Google Play Console, app analytics and the app owner.
2. Official competitor listings, websites and release notes.
3. Official documentation and public company statements.
4. Reputable research providers with transparent methodology.
5. Community discussions and user reviews as qualitative evidence.
6. Unverified third-party estimates, clearly labelled.

Do not turn an estimate into a fact. Cite sources in reports and retain the source URL in the database.

---

# 8. Autonomy, approvals and safety

The system should be mostly autonomous for research and internal analysis, but not for consequential external actions.

## 8.1 Allowed without approval

- Read public sources within their terms.
- Analyse owner-provided performance exports.
- Organise research records.
- Draft reports, keywords, listing copy and content.
- Generate experiment proposals.
- Send internal notifications to the owner.
- Create local project files and test workflows.

## 8.2 Owner approval required

- Publishing or editing a Play Store listing.
- Starting or changing store experiments.
- Publishing social posts or videos.
- Replying to public reviews.
- Contacting creators, journalists, websites or users.
- Purchasing subscriptions or services.
- Starting, increasing or changing ad spend.
- Making production app changes.
- Changing analytics collection or privacy disclosures.
- Sharing data with third parties.

## 8.3 Security and privacy

- Never ask the owner to paste passwords, private keys or service-account secrets into prompts or documents.
- Use secure credential storage and least-privilege access.
- Do not collect note content or other sensitive app-user content.
- Do not expose user-level analytics unnecessarily.
- Keep personal data out of Telegram notifications.
- Document data sources, retention and deletion.
- Respect API terms, robots policies, rate limits and platform policies.

---

# 9. Claude project / plugin structure

Create the implementation using the current officially supported Claude plugin, skills, subagent and Cowork mechanisms. Confirm the format from current Anthropic documentation before writing files.

A proposed logical project layout is:

```text
keep-notes-growth-engine/
  README.md
  BUILD_STATUS.md
  OPERATIONS_GUIDE.md
  CHANGELOG.md

  agents/
    growth-director.md
    market-researcher.md
    competitor-analyst.md
    aso-specialist.md
    review-analyst.md
    content-strategist.md
    growth-analyst.md

  skills/
    research-verification/
    market-research/
    competitor-intelligence/
    aso-keyword-research/
    aso-listing-optimisation/
    review-analysis/
    content-strategy/
    profitability-analysis/
    growth-reporting/

  workflows/
    daily-intelligence.md
    competitor-report.md
    aso-audit.md
    review-analysis.md
    content-plan.md
    weekly-growth-review.md
    monthly-business-review.md

  templates/
    competitor-report.md
    keyword-report.md
    review-analysis.md
    content-calendar.md
    experiment-report.md
    growth-dashboard.md

  data/
    source-register.csv
    competitors.csv
    keywords.csv
    experiments.csv
```

This is a logical layout, not a guarantee that every folder is directly recognised by Claude. Adapt it to the actual supported packaging format. Keep the project portable and version-controlled where possible.

---

# 10. Agent responsibilities and handoffs

## Growth Director

- Owns the business objective and prioritisation.
- Assigns tasks to specialists.
- Resolves conflicting recommendations.
- Checks evidence quality.
- Produces the daily, weekly and monthly reports.
- Maintains the experiment backlog.
- Ensures the owner approval boundary is respected.

## Market Researcher

- Identifies market trends and unmet needs.
- Separates market-level signals from app-specific evidence.
- Produces opportunity hypotheses with evidence and confidence.

## Competitor Analyst

- Maintains competitor profiles and snapshots.
- Detects meaningful changes.
- Explains relevance to Keep Notes.
- Avoids unsupported claims about competitor performance.

## ASO Specialist

- Researches keywords and listing conversion.
- Evaluates keyword relevance and competition.
- Drafts listing improvements.
- Requires approval before publication.

## Review Analyst

- Identifies recurring user pain points and positive themes.
- Distinguishes isolated feedback from recurring patterns.
- Suggests product and support improvements.

## Content Strategist

- Converts validated product benefits and user needs into content ideas.
- Creates scripts, captions and calendars.
- Avoids unsupported feature claims and generic content at scale.

## Growth Analyst

- Analyses acquisition, engagement, retention and revenue.
- Compares cohorts and channels.
- Calculates profitability using documented definitions.
- Recommends experiments and stop/continue decisions.

## Required handoff format

Every specialist report should include:

1. Objective
2. Scope and date range
3. Sources and evidence
4. Findings
5. Confidence and limitations
6. Business implications
7. Recommended actions
8. Expected metric impact
9. Approval required: yes/no
10. Data or follow-up needed

---

# 11. Reporting formats

## Daily intelligence report

Keep it concise:

- Three most important findings
- Important competitor changes
- Relevant keyword/search developments
- New review themes
- Content opportunities
- Risks or anomalies
- Recommended next action
- Sources

If nothing meaningful changed, say so. Do not manufacture daily insights.

## Weekly growth review

- Acquisition and store conversion trends
- Country/source breakdown
- Retention and engagement
- Ad and IAP revenue
- Competitor developments
- ASO progress
- Content performance
- Experiment status
- Top three priorities for next week
- Owner decisions required

## Monthly business review

- Performance versus previous month
- Cohort quality and revenue
- Channel profitability
- Market opportunities
- Product feedback themes
- Experiments and lessons
- Tool cost versus value
- Strategic recommendations
- Next month's plan

---

# 12. Experiment management

All significant growth recommendations should be converted into experiments.

Each experiment must have:

- ID and name
- Problem/opportunity
- Evidence
- Hypothesis
- Target audience/country
- Change being tested
- Primary success metric
- Guardrail metrics
- Baseline
- Start/end dates
- Required owner approval
- Result
- Interpretation
- Decision: keep / iterate / stop

Do not claim causation from a simple before-and-after comparison when other factors may explain the change. Record seasonality, campaign changes and other confounders.

---

# 13. Current official documentation to verify

Claude must check the latest documentation at implementation time. These links are starting points, not a substitute for checking current versions.

- Claude Cowork overview: https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork
- Claude Cowork scheduled tasks: https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork
- Anthropic API: https://www.anthropic.com/api
- Google Play Console help: https://support.google.com/googleplay/android-developer/
- Google Play Developer API: https://developer.android.com/google/play/developer-api
- Firebase Analytics: https://firebase.google.com/docs/analytics
- Google Analytics / BigQuery: https://developers.google.com/analytics/bigquery/overview
- n8n documentation: https://docs.n8n.io/
- n8n license/use: https://support.n8n.io/article/can-i-use-your-license-for-my-use-case
- ASO Lab: https://getasolab.com/
- AppTweak: https://www.apptweak.com/
- Ahrefs pricing: https://ahrefs.com/pricing
- Metricool: https://metricool.com/
- Creatomate pricing: https://creatomate.com/pricing

Check whether each service is available in the owner's region and whether its free tier supports the required use case.

---

# 14. Implementation sequence and definition of done

## First implementation sprint

Claude should execute these tasks in order:

1. Inspect the available environment and current Claude capabilities.
2. Verify current official Claude plugin/skill/subagent conventions.
3. Create the project root and project README.
4. Create `BUILD_STATUS.md`.
5. Create the Growth Director agent definition.
6. Create the specialist agent definitions.
7. Create the evidence-verification skill.
8. Create the market research and competitor skills.
9. Create the ASO and review-analysis skills.
10. Create content strategy, profitability and reporting skills.
11. Create report templates and source register.
12. Create the daily intelligence and weekly review workflows.
13. Run a sample research cycle using available free sources.
14. Check all claims and links.
15. Produce a Phase 1 baseline report and a list of missing owner data.

Do not create fake sample metrics. If a test needs sample records, label them clearly as synthetic.

## Definition of done for the overall project

The Growth Engine is considered operational when:

- It can research and report using traceable sources.
- It can maintain structured historical records.
- It can monitor relevant competitors and user feedback within source constraints.
- It can analyse Play Store and app performance data when provided or connected.
- It can propose ASO, product and content experiments.
- It can evaluate revenue and retention rather than just downloads.
- It can produce daily, weekly and monthly reports.
- It has tested failure handling, backups and security for automated infrastructure.
- It respects the owner's approval boundaries.
- Its recurring costs and business value are visible.

---

# 15. Final instruction to Claude

You are not being asked to build every phase immediately.

**Your immediate mission is Phase 1.**

Start by verifying the current Claude environment and official documentation. Then create the Phase 1 project files and working agent/skill structure. Use free sources and the owner's existing Claude Pro subscription. Produce the first evidence-backed Keep Notes growth audit and a practical 30-day action plan.

At the end, show:

1. Files created and where they are located.
2. Agents and skills available.
3. Workflows tested and their results.
4. Data sources successfully accessed.
5. Data sources that still require manual input or owner authorisation.
6. Any limitations or risks.
7. Phase 1 completion checklist.
8. A recommendation on whether the evidence justifies moving to Phase 2.

Do not purchase tools, incur API charges, publish content, modify the Play listing or launch advertising without explicit owner approval.
