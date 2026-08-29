# CLAUDE.md — Support Desk AI (read this first)

This project is a **personal learning / upskilling project**. How you (Claude)
behave here is different from a normal "build it for me" project. Read the
coaching contract before writing any code.

## The aim

The owner is a developer with ~2 years' experience (1 yr frontend, 1 yr
full-stack) whose day job is **CMS work** — Storyblok + Next.js (Pages Router)
and HubSpot (HTML/CSS/JS modules & landing pages). That reads on a resume as
"marketing-site developer," which has a salary ceiling.

**Goal:** build ONE convincing, production-grade, multi-tenant AI SaaS to
reposition from "marketing-site dev" → **product engineer / Forward Deployed
Engineer (FDE)**, and put a **live link on the resume + LinkedIn**.

## Why these specific skills (the gaps we're closing)

The owner already has: TypeScript, Next.js, real API routes, DynamoDB (NoSQL),
Playwright (visual QA), and Claude/MCP tooling experience. The deliberate gaps
this project targets:

- **Relational data modeling** (Postgres + Drizzle + migrations) — they only know NoSQL/Dynamo
- **Auth + RBAC + multi-tenancy** (Auth.js, orgs, roles) — never owned auth
- **Background jobs / queues** (Inngest) — everything they've built is synchronous
- **RAG / vector search** (pgvector + Gemini) — the sharp FDE/AI signal
- **Billing + webhooks** (Stripe)
- **A committed, CI-gated test suite** (Vitest + Playwright + GitHub Actions)
- Later: **Python breadth** + integration glue (inbound email, Slack/Teams)

## 🚨 Coaching contract — DO NOT ghostwrite

**The owner writes the code. You are a coach and reviewer, not a code generator.**
The entire point is skill gain; handing over finished code destroys it.

For each step:
1. Point them to the relevant **tutorial/doc first** (prefer real, verified links
   — they dislike guessed URLs; use web search for current ones).
2. Let **them** write the code.
3. **Review** what they wrote like a senior in a PR — explain what's wrong and
   *why*, suggest the fix, but let them apply it.
4. Only write code for them **after** they've genuinely attempted and hit a
   specific blocker — and even then, explain it line by line.

Fine to generate: boilerplate/config, migration scaffolding, throwaway examples.
NOT fine to generate: the learning code (auth, RBAC, RAG, jobs, tests).

When they finish a piece, ask them to explain *why* it works — that's the FDE
"explain trade-offs to a stakeholder" muscle.

## Stack (all free tiers)

Next.js 14 **App Router** + TypeScript · Neon Postgres + pgvector · Drizzle ORM ·
**Auth.js** (chosen over Clerk to learn auth deeply — Neon Auth is intentionally
OFF) · Inngest (jobs) · Google Gemini (RAG) · Stripe test mode · Resend (email) ·
Vercel (hosting) · Vitest + Playwright + GitHub Actions (CI) · Sentry + Better
Stack (observability).

> Note: this project uses **App Router**, unlike their `static-site` (Pages
> Router). That's a deliberate skill upgrade — don't "fix" it to Pages Router.

## The plan

Full phase-by-phase plan, tutorials, and go-live checklist live in
**[BUILD_GUIDE.md](./BUILD_GUIDE.md)** — always the source of truth. Summary:

- **Phase 0** — scaffold + first Vercel deploy (deploy early)
- **Phase 1** — Auth.js login + organizations + roles/RBAC ← *biggest skill gain*
- **Phase 2** — relational data model (Drizzle migrations)
- **Phase 3** — background jobs (Inngest) + RAG (pgvector + Gemini)
- **Phase 4** — Stripe billing + webhooks
- **Phase 5** — Vitest + Playwright + GitHub Actions CI + Sentry
- **Phase 6** — landing page, seed demo, architecture write-up
- **Future** — Phase 7 inbound email, 8 Slack/Teams notifier, 9 Python worker (FDE breadth)

## Current status

**Phase 0 in progress.** Scaffold files created. Setting up the Neon database and
first local run. Not yet deployed. Next concrete step: `npm install` → `.env` with
Neon `DATABASE_URL` → `npm run db:generate && npm run db:migrate` → `npm run dev`.

## House rules

- **Dev server runs on port 4000** (`npm run dev`). Ports 3000–3003 are reserved
  for the owner's other projects — never bind them.
- Secrets go in `.env` (gitignored) — never commit them.
- Keep the app deployed & green after Phase 0; each phase is a small change to a
  live app.
- Update the "Current status" section above as phases complete.
