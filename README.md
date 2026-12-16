<div align="center">

# Fontez Brooks

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1200&color=58A6FF&center=true&vCenter=true&width=800&lines=Deploys+to+where+the+problem+is;Verifies+product+behavior.+Feeds+it+back+to+engineering.;Turns+bespoke+fixes+into+repeatable+solutions;Writes+solution+code+with+partners%3A+Python+%7C+TypeScript+%7C+SQL;AI+systems+shipped%3A+LLM-as-judge%2C+RAG%2C+agent+pipelines)](https://readme-typing-svg.demolab.com)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-fontez--brooks-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/fontez-brooks)
[![Website](https://img.shields.io/badge/Website-appdaddystudios.com-00D4AA?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.appdaddystudios.com/)
[![Writeup](https://img.shields.io/badge/Writeup-LLM--as--Judge_Calibration-8957E5?style=for-the-badge&logo=github&logoColor=white)](https://github.com/fontezbrooks/llm-as-judge-calibration)
[![Email](https://img.shields.io/badge/Email-fontez0622%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:fontez0622@gmail.com)

</div>

---

## About

I build and test software that has to work where people use it. Six years deploying an enterprise video platform at customer sites; now an SDET building test infrastructure and shipping AI systems (evaluation, RAG, agent pipelines) to non-technical stakeholders. appDaddy Studios is my one-person studio: the apps and tools I build on my own time, plus apps for two paying startup-scale clients. Three apps are live on the App Store.

- **Deployment:** built a Windows failover cluster with no license cost and deployed it on customer premises.
- **Testing:** owned end-to-end tests for a mission-critical control-room platform; led the Cypress to Playwright migration (87 specs, 2+ person-days saved per regression).
- **Repeatable:** packaged a meeting agent as a plugin that 5 teammates installed with one command.
- **AI:** calibrated an LLM judge against human reviewers (κ 0.20 to 0.37, false approvals 50% to 33%).

---

## Bespoke → Repeatable

| Bespoke problem | Repeatable artifact | Adoption |
|---|---|---|
| Loom exposes no public API; the team wanted action plans from meeting transcripts | Reverse-engineered the transcript endpoints → schema-validated LLM pipeline → **[loomDaddy](https://github.com/fontezbrooks/loomDaddy)** plugin + a private team marketplace | 5 teammates, one-command install; concept → release in 2 days |
| Prompt changes judged anecdotally, days per cycle | Calibrated LLM-as-judge harness + pre-registered A/B loop → **[public writeup](https://github.com/fontezbrooks/llm-as-judge-calibration)** | Acceptance 0.9% → 6.2% in 3 weeks; method published |
| Every QA engineer re-deriving an AI-assisted test workflow | **[ai-assisted-qa-kit](https://github.com/fontezbrooks/ai-assisted-qa-kit)** (CLAUDE.md, rules, prompt library, MCP config for Playwright/Cypress) + **[playwright-e2e-starter-kit](https://github.com/fontezbrooks/playwright-e2e-starter-kit)** | Released July 2026 |

---

## Highlighted Projects

### Meeting-Intelligence Agent + Team Plugin Marketplace — [loomDaddy](https://github.com/fontezbrooks/loomDaddy)
Loom has no public API, so I reverse-engineered its transcript endpoints behind an authenticated session and built a pipeline that runs schema-validated LLM analysis on meeting transcripts and publishes action plans to Notion and Google Drive. Then made it repeatable: packaged as a plugin, stood up a private team marketplace, onboarded 5 teammates via one command. Concept to team-installable release in two days.

### Calibrated LLM-as-Judge + Analytics — [writeup](https://github.com/fontezbrooks/llm-as-judge-calibration)
Designed an evaluation harness calibrated against human-labeled ground truth (Cohen's κ 0.20 → 0.37, false approvals 50% → 33%, recall held at 0.80) with hallucination and grounding guardrails, plus the analytics dashboard and automated reporting stakeholders use to judge program health. The improvement loop it powers raised acceptance from 0.9% to 6.2% in three weeks.

### Retrieval-Augmented "Ask Anything" Assistant
Built and shipped an assistant that lets non-engineer business users ask plain-language questions against structured company data (structured-first, retrieval-second routing; DuckDB, embeddings with Chroma, local LLM serving), deployed on-premise so sensitive data never leaves the environment. Owned it from ambiguous request to a leadership-demo bar; validated by 54 automated tests. *Internal — no public code.*

---

## appDaddy Studios

My one-person studio: apps, automation and test tools I build and ship myself. Client apps belong to their owners; I link their store pages.

| Project | What it is | Proof |
|---|---|---|
| [parkDaddy](https://github.com/fontezbrooks/parkDaddy) | iOS guest-parking app: one-tap renewal through a parking vendor's undocumented hosted checkout, with expiry reminders | [App Store](https://apps.apple.com/us/app/parkdaddy/id6761696222) |
| [loomDaddy](https://github.com/fontezbrooks/loomDaddy) | Meeting-intelligence agent: Loom transcripts to schema-validated LLM analysis to action plans in Notion; Claude Code plugin with 10 Agent Skills | 5 teammates onboarded; MIT license |
| [cookDaddy](https://github.com/fontezbrooks/cookDaddy) | Couples meal-decision app (Expo, Supabase, Clerk), built with agent-orchestrated TDD; pre-release | 560+ tests, over 96% line coverage, 90% CI gate |
| [docudaddy](https://github.com/fontezbrooks/docudaddy) | Desktop app (Tauri, Rust, React) that records screen walkthroughs and writes step-by-step guides | Prototype, public source |
| [QA kits](https://github.com/fontezbrooks/ai-assisted-qa-kit) | AI-Assisted QA Kit and a [Playwright starter kit](https://github.com/fontezbrooks/playwright-e2e-starter-kit) | Both public; starter kit passes its CI run |
| The Southern Shmooze (client) | Registry app for vetted Metro Atlanta service businesses (Expo, Supabase, PostHog), 60+ merged pull requests | [App Store](https://apps.apple.com/us/app/the-southern-shmooze/id6784800353) |
| Gulch (client) | Curated Atlanta art-events app for GULCH Magazine | [App Store](https://apps.apple.com/us/app/gulch-atlanta-art-events/id6785846203) |

---

## How the judge-calibration loop works

```mermaid
flowchart LR
  G[Generator prompt vN] --> C[Candidates]
  C --> H[Human Yes/No<br/>ground truth]
  C --> J[LLM judge<br/>verdict + sub-checks]
  H --> S{Split rationales}
  S -->|addressable| K[Calibrate: confusion matrix,<br/>Cohen's kappa, per-rule failures]
  S -->|not addressable| X[Excluded from calibration]
  J --> K
  K --> D[Disagreement table]
  D --> O[Observe: dominant cluster]
  O --> Dg[Diagnose: prompt rule, file:line]
  Dg --> Hy[Hypothesize: predicted metric moves]
  Hy --> AB[A/B: pin baseline, bump prompt version]
  AB --> Dec{Predictions held?}
  Dec -->|ship| G
  Dec -->|revert / iterate| Dg
```

One documented cycle: κ 0.20 → 0.37, false approvals 50% → 33%, recall held at 0.80. Full method in the [writeup](https://github.com/fontezbrooks/llm-as-judge-calibration).

---

## Deployed at

Six years of regular customer-site work on an enterprise video-wall platform for mission-critical control rooms.

- Set up networking, troubleshot the deployed solution, and integrated with client systems alongside customer engineering staff.
- Deployed the HA failover cluster on-site, including at Facebook's Menlo Park campus.
- Automated bare-metal reprovisioning (iPXE + wimboot over dnsmasq/TFTP) across multi-country VLANs — 2–3 hours saved per server.

---

## Tech Stack

<div align="center">

### Languages & Systems
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-4479A1?style=for-the-badge&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)
![Bash](https://img.shields.io/badge/Bash-4EAA25?style=for-the-badge&logo=gnubash&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)

### Data & Analytics
![Snowflake](https://img.shields.io/badge/Snowflake-29B5E8?style=for-the-badge&logo=snowflake&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![DuckDB](https://img.shields.io/badge/DuckDB-FFF000?style=for-the-badge&logo=duckdb&logoColor=black)
![Firestore](https://img.shields.io/badge/Firestore-DD2C00?style=for-the-badge&logo=firebase&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-FF4438?style=for-the-badge&logo=redis&logoColor=white)

### AI / LLM
![Anthropic](https://img.shields.io/badge/Anthropic-191919?style=for-the-badge&logo=anthropic&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-000000?style=for-the-badge&logo=ollama&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge&logo=langgraph&logoColor=white)
![Chroma](https://img.shields.io/badge/Chroma-FF6F00?style=for-the-badge&logoColor=white)

### Testing & Quality
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logoColor=white)
![Cypress](https://img.shields.io/badge/Cypress-69D3A7?style=for-the-badge&logo=cypress&logoColor=black)
![pytest](https://img.shields.io/badge/pytest-0A9EDC?style=for-the-badge&logo=pytest&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

### Cloud & Delivery
![GCP](https://img.shields.io/badge/GCP-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![GitLab CI](https://img.shields.io/badge/GitLab_CI-FC6D26?style=for-the-badge&logo=gitlab&logoColor=white)

### Integration
![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![Salesforce](https://img.shields.io/badge/Salesforce-00A1E0?style=for-the-badge&logo=salesforce&logoColor=white)
![WSFC](https://img.shields.io/badge/Windows_Server_Failover_Clustering-0078D4?style=for-the-badge&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

</div>

---

## GitHub Stats

<div align="center">

<img src="https://github-readme-stats.vercel.app/api?username=fontezbrooks&show_icons=true&theme=github_dark&hide_border=true&bg_color=0d1117&title_color=58a6ff&icon_color=58a6ff&text_color=c9d1d9&hide=stars&include_all_commits=true&count_private=true" alt="GitHub Stats" />

</div>

---

## Ask me about

- Reverse-engineering undocumented APIs (Loom transcripts, a vendor's parking catalog) with zero-cost read-only probes.
- Calibrating an LLM judge you can actually trust — and what to exclude from calibration so the number means something.
- Zero-license HA failover on Windows Server: custom cluster resource, iSCSI shared storage, MongoDB behind a floating IP.
- Re-gating E2E as a release blocker after a defect escaped with 100% unit coverage.

<div align="center">

### Let's connect

Open to conversations on deployment engineering, AI evaluation, and test infrastructure.

[![Email](https://img.shields.io/badge/Get_in_Touch-Email_Me-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:fontez0622@gmail.com)

</div>
