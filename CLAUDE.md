# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Developer commands

```bash
pnpm dev        # start dev server at localhost:3000
pnpm build      # production build
pnpm start      # run production build
pnpm lint       # eslint (Next.js config)
```

Package manager is **pnpm**. No test runner is configured yet.

## Important: Next.js version

This project runs **Next.js 16**, which has breaking changes from earlier versions. Before writing any Next.js-specific code, consult `node_modules/next/dist/docs/` for current APIs. Do not rely on training-data knowledge of Next.js conventions — they may be wrong here.

## Current state

The repo is a fresh `create-next-app` scaffold. The only source files are [app/layout.tsx](app/layout.tsx) and [app/page.tsx](app/page.tsx). The product architecture below describes what will be built here.

## Path alias

`@/*` maps to the project root (e.g. `@/components/...` resolves from the repo root).

---

# EG Expert — AI Chat Platform

> A multi-tenant AI assistant for EG, combining a domain-expert chat interface with a dynamic connector hub that bridges third-party apps and EG's own internal products.

This file is the onboarding brief for Claude (or any new contributor) joining this project. Read it first.

---

## 1. Vision

EG serves many verticals (salons, trades, real estate, accounting, HR/payroll, etc.) with specialised software. Today, domain knowledge is scattered across regulations, internal playbooks, product databases and individual consultants' heads.

EG Expert unifies that into a single chat-first product:

- A professional in any EG vertical can ask domain-specific questions and get grounded, cited, actionable answers.
- Internal EG consultants use the same product as an expert assistant across business units.
- Responses are dynamic — text, images, charts, tables, and action cards — so the UI adapts to each answer instead of a flat markdown reply.
- Connectors (Outlook, Gmail, Google Calendar, Jira, Slack, SharePoint, plus EG's own internal systems) let the assistant take real actions and pull live data, not just talk.

## 2. Primary users

The product is multi-tenant with two user personas sharing one runtime:

- **External EG customers** — e.g. a salon owner, a construction foreman, an estate agent. They ask vertical-specific questions and want answers grounded in the regulations and playbooks that apply to their business.
- **Internal EG experts / consultants** — they use the same chat to serve clients across business units, switching domain context as needed.

Tenancy model: per-organisation workspace with domain context (vertical, role, locale) attached to every session.

## 3. Architecture (end-to-end)

```
[ Users (external + internal) ]
        ↓
[ Auth & Tenant Resolution — SSO / OAuth / SCIM ]
        ↓
[ Tenant Workspace + Domain Context ]
        ↓
[ Chat UI (Next.js + TS + Tailwind, streaming) ]
        ↓
[ Agent Orchestrator ] ──► LLM Provider (Claude / Azure OpenAI)
        │               ──► Domain Knowledge (RAG per vertical)
        │               ──► Tool & Connector Layer
        │               ──► Guardrails (PII, policy, citations)
        ↓
[ Dynamic Response Renderer ] ──► text / citations / images / charts / tables / action cards
        ↓
[ Telemetry, Eval, Feedback Loop ]  ──► back into Orchestrator
```

The Tool & Connector Layer fans out to:

- **MCP Connector Hub** — Outlook, Gmail, Google Calendar, Jira, Slack, SharePoint, etc.
- **Internal EG Project APIs** — EG Salon Cloud, EG Payroll, EG Property Insights, shared EG data services, all exposed as internal MCP servers.

The canonical workflow diagram is maintained as a FigJam board (see *References* below).

## 4. Tech stack

- **Frontend:** Next.js 14+ (App Router), TypeScript, Tailwind CSS, shadcn/ui.
- **Streaming:** Server components + Vercel AI SDK / equivalent for token streaming and tool calls.
- **Charts:** Recharts (prototype uses it) — can swap for Visx if needed at scale.
- **Icons:** lucide-react.
- **Auth:** SSO (SAML/OIDC) with SCIM provisioning for enterprise tenants.
- **LLM:** Claude as the default model; Azure OpenAI as fallback / enterprise option.
- **RAG:** Per-vertical knowledge base; evaluate hybrid retrieval (BM25 + vector) and chunk-level citations.
- **Connectors:** **MCP as the runtime protocol, OAuth for delegated auth** (hybrid). Internal EG products ship internal MCP servers.
- **Observability:** OpenTelemetry traces on every LLM call and tool call; per-tenant eval dashboards.

## 5. Key product concepts

### 5.1 Domain expert mode
The assistant's persona and grounding change based on the selected vertical. The prototype supports Hair Salon, Trades & Construction, Real Estate, Accounting, and HR & Payroll. Each vertical has:

- A curated knowledge base (regulations, EG playbooks).
- Vertical-specific suggested prompts.
- A visual badge on responses ("Hair Salon expert").

### 5.2 Dynamic response renderer
The LLM emits **typed content blocks** rather than plain markdown. The renderer knows how to draw each type:

- `text` — prose with inline citations.
- `citations` — stacked reference chips linked to source docs.
- `stats` — KPI cards with trend deltas.
- `chart-bar` / `chart-line` — Recharts-powered charts.
- `images` — images from EG asset library or web fetch.
- `table` — structured tabular data.
- `action-card` — a call-to-action that invokes a connector (e.g. "Add to Outlook").

**Rule:** adding a new content type means adding a new block kind here, not ad-hoc markdown hacks.

### 5.3 Connector strategy
- Connectors are modelled as **MCP servers**. OAuth (per-user or per-tenant) is the auth handshake; MCP is the runtime protocol.
- Every connector has a **scope**: `User` (each user connects their own Gmail) or `Tenant` (admin connects once, staff inherit — e.g. Jira, SharePoint).
- **Internal EG products are connectors too.** They're exposed as internal MCP servers so the assistant can read tenant data and perform actions against EG's own apps without bespoke plumbing.
- The connector hub in the UI lets users toggle connections, see scope and permissions, and browse an install catalogue.

### 5.4 Guardrails
- Every externally-sourced claim must carry a citation. No citation → don't state it.
- PII redaction on inbound content where required by vertical (e.g. HR).
- Policy checks before any write action through a connector (send email, book meeting, create ticket).

## 6. Repository layout (target)

```
apps/
  web/                     # Next.js app
    app/
      (auth)/              # SSO routes
      (chat)/              # Chat UI
      connectors/          # Connector hub UI
    components/
      chat/                # Message, MessageBlock, Composer
      renderer/            # Typed block renderers (text, chart, card, ...)
      connectors/          # Connector tiles, OAuth flows
    lib/
      orchestrator/        # Plan/route, tool dispatch
      rag/                 # Retrieval, chunking, reranking
      mcp/                 # MCP client wrapper
      guardrails/
      telemetry/
packages/
  domain-kb/               # Per-vertical KB ingestion pipelines
  mcp-servers/             # Internal EG MCP servers
  shared-types/            # Typed content blocks, tenant model, etc.
docs/
  architecture.md
  decisions/               # ADRs
```

## 7. Current status (April 2026)

- **FigJam workflow:** done — single canonical architecture diagram.
- **UI prototype:** done — single-file React prototype at `eg-ai-chat-prototype.jsx` demonstrating chat UI, dynamic renderer, domain switcher, and connector hub. No real LLM or connectors wired yet.
- **Next candidates:** (a) connector setup flow wireframe, (b) Next.js scaffold with streaming chat + mocked orchestrator, (c) PRD + ADRs for stakeholder review.

## 8. Open decisions

These need product/engineering calls before we scale past prototype:

1. **KB scope per tenant vs per vertical.** Does each tenant upload/own their KB, or does EG curate one "hair salon expert" KB shared across all salon tenants? Mixed model is likely — but we need to draw the line.
2. **Connector scope defaults.** Which connectors default to User scope vs Tenant scope? Governance implications for Gmail/Outlook especially.
3. **Two-way actions for internal EG projects.** v1 read-only, or do we ship write actions (create Jira ticket, post to Slack, update EG Payroll record) from day one?
4. **Model routing policy.** Claude-only, or per-vertical model choice? Cost vs quality per tenant.
5. **Eval strategy.** What's the per-vertical gold set, and who owns it (PM, domain experts, external auditors)?

## 9. Conventions for contributors (and for Claude)

- **Prefer typed content blocks over freeform markdown.** If a response wants a chart, it emits a `chart-*` block; don't ASCII-art it.
- **Every LLM call is traced.** Add tenant id, vertical, and tool invocations to the span.
- **Every connector call goes through the MCP client wrapper.** Don't call provider SDKs directly from app code.
- **Guardrails run before any write action.** If you add a new tool, register its policy check.
- **Tenant isolation is a hard line.** Never mix tenant data in retrieval or caching keys. Test this.
- **Citations are non-negotiable for regulated content** (legal, medical, safety, financial).

## 10. Glossary

- **Vertical / Domain** — the industry context (salon, trades, real estate, etc.).
- **Tenant** — an EG customer organisation (or "EG Internal" for consultants).
- **Orchestrator** — the component that plans a response, decides what to call (LLM / RAG / tool), and emits typed blocks.
- **MCP** — Model Context Protocol. The plugin-style protocol used for all connectors, external and internal.
- **Action card** — a response block that invites the user to execute a connector-backed action.

## 11. References

- FigJam workflow: EG AI Chat Platform — End-to-End Workflow (see project links).
- Prototype: `eg-ai-chat-prototype.jsx` in this folder.
- Related Anthropic docs: MCP spec, Claude Agent SDK, prompt-engineering guide.

---

_Maintainer: Manjeeth (mamsh@eg.dk). Last updated: 2026-04-21._
