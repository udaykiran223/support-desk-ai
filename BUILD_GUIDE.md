# Support Desk AI — Build Guide (scratch → live)

A complete, self-paced plan to build a production-ready, multi-tenant AI SaaS
and put a **live link on your resume/LinkedIn**. Everything here runs on **free
tiers** — no credit card required for the core path.

Each phase says: **what you build → why it matters → exact steps → what to watch
to learn it.** Do them in order. Deploy at the end of Phase 0 and keep the live
URL green from then on.

> Estimated pace: ~8–10 weeks at 6–10 focused hours/week. Faster if full-time.

---

## The one rule: deploy early, deploy often

Ship the empty scaffold to a public URL on **day one** (Phase 0). Every phase
after that is a small, safe change to an already-live app. This is how real
teams work and it kills the "it works on my machine, but nothing's online"
resume problem.

---

## Prerequisites (½ day)

- **Node.js 20+** and **npm** installed (`node -v`)
- A **GitHub account** (free)
- **VS Code** (or Cursor)
- Accounts (all free, sign up as you reach each phase): Neon, Vercel, Google AI
  Studio, Inngest, Stripe, Resend, Sentry, Better Stack

**Learn the mental model first (optional but worth it):**
- 📺 *Fireship* — "Next.js in 100 Seconds" and "100+ Web Dev Things Explained"
- 📺 *Fireship* — "PostgreSQL in 100 Seconds" (you know DynamoDB; this contrasts SQL vs NoSQL)

---

## Phase 0 — Scaffold + first deploy (Week 1)

**Goal:** the code in this folder builds, connects to a real database, and is
live on Vercel.

### Steps
1. Install deps:
   ```bash
   cd ~/Desktop/support-desk-ai
   npm install
   ```
2. **Create the database (Neon):**
   - Go to https://neon.tech → sign up → **New Project**.
   - Copy the **pooled connection string** (Dashboard → Connection Details).
   - `cp .env.example .env` and paste it as `DATABASE_URL`.
3. **Generate + run the first migration** (turns `src/db/schema.ts` into real tables):
   ```bash
   npm run db:generate   # writes SQL into ./drizzle
   npm run db:migrate    # applies it to Neon
   npm run db:studio     # optional: browse your tables in the browser
   ```
4. **Run locally:** `npm run dev` → open http://localhost:3000
5. **Push to GitHub:**
   ```bash
   git init && git add -A && git commit -m "Phase 0: scaffold"
   # create an empty repo on github.com, then:
   git remote add origin https://github.com/<you>/support-desk-ai.git
   git branch -M main && git push -u origin main
   ```
6. **Deploy to Vercel:**
   - https://vercel.com → **Add New → Project** → import your GitHub repo.
   - Add the `DATABASE_URL` env var (Settings → Environment Variables).
   - Deploy. You now have a **live URL**. 🎉

### Learn while doing
- 📺 *Next.js official "Learn" course* (nextjs.org/learn) — free, first-party
- 📖 *Drizzle ORM docs* → "Get started → Neon"
- 📺 *Web Dev Simplified* — "Learn Drizzle ORM"

✅ **Done when:** the scaffold page loads on your `*.vercel.app` URL.

---

## Phase 1 — Auth + organizations + roles (Weeks 2–3) ⭐ biggest skill gain

**Goal:** users sign in, create/join an **organization**, and get a **role**
(owner/admin/member). API and pages are guarded so a user only ever sees their
own org's data (multi-tenancy).

### Steps
1. Add Auth.js: `npm install next-auth@beta @auth/drizzle-adapter`
2. Generate a secret: `npx auth secret` → adds `AUTH_SECRET` to `.env`.
3. Create a **GitHub OAuth app** (GitHub → Settings → Developer settings → OAuth
   Apps). Callback URL: `http://localhost:3000/api/auth/callback/github` (add
   the Vercel one too). Put the ID/secret in `.env`.
4. Wire the Drizzle adapter to your `users` table; add Auth.js's `accounts` /
   `sessions` tables to `schema.ts`, then `npm run db:generate && npm run db:migrate`.
5. Build:
   - a sign-in page,
   - an **onboarding** step: "create your organization" → inserts an `organizations`
     row + an `owner` `memberships` row,
   - an **invite members** flow (email via Resend) that creates `member` memberships,
   - a `requireRole()` helper used in every server action / API route.
6. Deploy. Confirm two different Google/GitHub accounts see **different** org data.

### Learn while doing

**Docs (source of truth):**
- 📖 [Auth.js — Getting Started](https://authjs.dev/getting-started)
- 📖 [Auth.js — Drizzle adapter](https://authjs.dev/getting-started/adapters/drizzle)
- 📖 [Auth.js — Session management](https://authjs.dev/getting-started/session-management)

**Videos — Phase 1a (Auth.js login; pick one as your main):**
- 🎥 [Sam Meech-Ward — Effortless Auth in Next.js 14 (Auth.js + Drizzle)](https://www.youtube.com/watch?v=-JnEuvPmt-Q) — **primary**, exact stack
- 🎥 [Dave Gray — NextJS 14 Auth using NextAuth/Auth.js (Complete Guide)](https://www.youtube.com/watch?v=nLgEERINs34) — thorough backup
- 🎥 [How To Set Up NextAuth 5 in Next.js (code included)](https://www.youtube.com/watch?v=xHQQ5I7E_H8) — short version
- 🎥 [Playlist — Learn Next-Auth v5 With Projects](https://www.youtube.com/playlist?list=PLIJrr73KDmRwWKE5c7XZeNhghKl5vhUbP)

**Videos — Phase 1b (orgs/roles/RBAC — these use Clerk; take the *model*, build it with Auth.js + your `memberships` table):**
- 🎥 [Multi-Tenant SaaS Auth — Organizations, RBAC, Verified Domains](https://www.youtube.com/watch?v=3PYtdzoQOKs) — best concept coverage
- 🎥 [Multi-Tenant Next.js SaaS — Clerk + PostgreSQL + Gemini (Full Course)](https://www.youtube.com/watch?v=3pZpgNaJe4w) — end-to-end tenant isolation
- 🔗 [Code With Antonio — course catalog](https://www.codewithantonio.com/) — gold-standard orgs/invites/roles flows

> Note: the Phase 1b videos are Clerk-based. You chose Auth.js to learn auth
> deeply — so watch them for *how orgs/roles/isolation are modeled*, then
> implement with Auth.js + your own tables. Ask for a code review at that point.

✅ **Done when:** org data is isolated per tenant and role checks block the wrong user.

---

## Phase 2 — Core data model (Week 4)

**Goal:** solid relational schema with foreign keys, indexes, and reproducible
migrations. (The starter `documents`, `tickets`, `messages` tables are already
in `schema.ts` — this phase is about *using* them well.)

### Steps
1. Build CRUD for **documents** (upload/paste help articles, scoped to org).
2. Build a **ticket inbox**: create tickets, view a ticket's `messages` thread.
3. Use Drizzle relational queries:
   `db.query.tickets.findMany({ with: { messages: true } })`.
4. Add the indexes you actually need; inspect query plans in Neon.
5. Every schema change → `npm run db:generate && npm run db:migrate` (never edit
   the DB by hand — migrations must replay from zero).

### Learn while doing
- 📖 *Drizzle docs* — "Relations", "Indexes", "Migrations"
- 📺 *freeCodeCamp* — a full "Postgres / relational database" course (contrast
  with the DynamoDB single-table design you already know)

✅ **Done when:** you can drop the DB, re-run migrations, and the app works.

---

## Phase 3 — Background jobs + RAG (Weeks 5–6) ⭐ the "wow" phase

**Goal:** uploading a doc triggers a **background job** that chunks it and stores
**embeddings**; a new ticket triggers a job that retrieves relevant chunks and
has the **AI draft a grounded answer**.

### Steps
1. **Enable pgvector** in Neon (`CREATE EXTENSION vector;`) and add an
   `embedding vector(768)` column to a `document_chunks` table.
2. **Inngest** for jobs: `npm install inngest` → create `/api/inngest` route.
   - Job A: `document.uploaded` → chunk text → embed each chunk (Gemini
     `text-embedding-004`) → insert vectors.
   - Job B: `ticket.created` → embed the question → vector-search top-K chunks →
     call Gemini to draft an answer → insert an `ai` message.
3. **Gemini** free key from https://aistudio.google.com/app/apikey.
4. Show the AI draft in the ticket UI with an "agent edits & sends" step.

### Learn while doing
- 📖 *Inngest docs* — "Next.js Quick Start" (queues/retries/steps with zero infra)
- 📖 *Neon / Supabase docs* — "AI & Vectors / pgvector" + "semantic search"
- 📺 **Jack Herrington** — RAG / embeddings with Next.js
- 📺 *Fireship* — "Vector databases" / "RAG in 100 seconds" for the concept

✅ **Done when:** a new ticket auto-produces a draft answer that cites your docs.

---

## Phase 4 — Billing (Week 7)

**Goal:** a paid "Pro" plan gated by a real subscription, synced via webhook.

### Steps
1. **Stripe test mode**: create a product + monthly price.
2. `npm install stripe` → a Checkout Session route → redirect to Stripe.
3. A **webhook** route (`/api/stripe/webhook`) updates the org's plan on
   `checkout.session.completed` / `customer.subscription.updated`.
4. Test locally with the **Stripe CLI** (`stripe listen --forward-to ...`).
5. Feature-gate something (e.g. doc limit) by plan.

### Learn while doing
- 📖 *Stripe docs* — "Accept a payment" + the official Next.js sample repo
- 📺 **Code With Antonio** / *Josh tried coding* — "Stripe subscriptions in Next.js"

✅ **Done when:** paying (test card `4242…`) flips your org to Pro via webhook.

---

## Phase 5 — Production-ready (Weeks 8–9) ⭐ the layer that gets you hired

**Goal:** the app has a **green test suite gating every merge**, error tracking,
uptime monitoring, rate limiting, and validated inputs.

### Steps
1. **Unit tests — Vitest:** `npm i -D vitest` → test your `requireRole()`,
   chunking, and helpers.
2. **E2E — Playwright:** `npm init playwright@latest` → test sign-in → create org
   → upload doc → create ticket → see AI draft. (You already know Playwright — use
   it as a *committed test suite* now, not just visual QA.)
3. **CI — GitHub Actions:** add `.github/workflows/ci.yml` that runs lint, build,
   Vitest, and Playwright on every PR. Protect `main` so merges require green CI.
4. **Validation:** wrap every API input in **Zod** (already a dependency).
5. **Rate limiting** on public endpoints (Upstash Redis free tier or Vercel).
6. **Observability:** add **Sentry** (errors) and **Better Stack** (uptime + logs).

### Learn while doing
- 📖 *Playwright docs* — "Getting started" + "CI"
- 📖 *GitHub Actions docs* — "Building and testing Node.js"
- 📺 *Fireship* — "GitHub Actions in 100 Seconds" for the model
- 📖 *Sentry docs* — "Next.js"

✅ **Done when:** a PR with a failing test is blocked from merging, and errors
show up in Sentry.

---

## Phase 6 — Polish + write-up (Week 10) — turn code into a story

**Goal:** make it *presentable* and *explainable* — this is what recruiters and
interviewers actually judge.

### Steps
1. A clean **landing page** explaining the product + a "Try demo" button.
2. A **seed script** that creates a demo org with sample docs + tickets so the
   live link isn't empty.
3. A **README architecture section** + a short **blog post / LinkedIn write-up**:
   - why Postgres (relational) here vs. the DynamoDB you used before,
   - why a queue instead of doing work in the request,
   - how RAG grounds answers,
   - how CI keeps it safe to change.
4. Record a 60–90s **Loom demo**; link it in the README and on LinkedIn.

✅ **Done when:** a stranger can open the live link, understand it in 30 seconds,
and try it without signing up for anything paid.

---

## Future phases (post-v1 — do these only after the go-live checklist passes)

These add **Forward Deployed Engineer** flavor: integration glue + a second
language. Don't start them until v1 is live and green — a finished, deployed v1
beats a half-built v2.

### Phase 7 — Inbound email → ticket (integration glue)
- A customer emails `support@yourdomain` → a webhook creates a `ticket` + a
  `customer` message → triggers the Phase 3 AI-draft job automatically.
- Free tools: **Resend inbound** or **Cloudflare Email Workers** (free).
- FDE signal: "I wired an external channel into the product" — classic FDE work.

### Phase 8 — Slack / Teams notifier (integration glue)
- On `ticket.created` (or AI-draft ready), post to a Slack/Teams channel via an
  **incoming webhook** so agents get pinged where they already work.
- Free tools: Slack Incoming Webhooks / Teams Incoming Webhooks (both free).
- FDE signal: meeting the customer in *their* tools, not forcing yours.

### Phase 9 — A Python worker (generalist breadth)
- Move the embedding/RAG pipeline (or add a new analytics job) into a small
  **Python** service (FastAPI + an Inngest/HTTP trigger), so the repo shows you
  aren't a single-language dev.
- FDE signal: FDE JDs almost always list Python; this closes that box.
- Learn: *FastAPI docs "First Steps"*, *freeCodeCamp FastAPI course*.

Each is a weekend-sized add-on. Ship them one at a time, redeploy, and add a line
to the write-up for each.

---

## Forward Deployed Engineer (FDE) positioning

If FDE roles are a target, present this project as **solving a customer's
problem**, not "a SaaS I built." FDE = software engineer + consultant. This
project proves 3 of the 5 FDE pillars; the rest come from how you present it.

**The 5 FDE pillars & where they come from:**
1. Scrappy full-stack shipping → **this project** 🟢
2. Integration / glue work → **this project** (webhooks, external APIs) + Phases 7–8 🟢
3. AI/LLM fluency (RAG, agents, MCP) → **Phase 3** + your existing Claude/MCP skills 🟢
4. Customer-facing communication → **your write-up + Loom demo** (not the code) 🟡
5. Generalist breadth (Python/data) → **Phase 9** 🟡

**Do this to tilt FDE-ward:**
- **Frame around a customer.** Write-up opens with "a support team needs grounded
  answers from their own docs," then "here's the integration I shipped" — never
  "I wanted to learn X."
- **Lead with the AI-tooling edge.** Your Figma-MCP + Playwright-MCP Claude skills
  are a *rare* FDE signal — few applicants have hands-on MCP/agent experience.
  Put them at the TOP of your resume, above this project.
- **Treat the architecture write-up as an FDE audition.** Explaining *why*
  (Postgres over DynamoDB here, a queue over inline work, RAG for grounding) is
  the evidence interviewers use for "can this person explain trade-offs to a
  stakeholder." Make it clear and decision-focused, not a feature list.
- **The Loom demo is your client-facing proxy.** Narrate it like you're showing a
  customer: their problem → what you built → live result.

**Why you're better positioned for FDE than you think:** your day job already *is*
integration work (Storyblok + HubSpot + Next.js glue), you're customer-adjacent
(martech), and you have real MCP/agent-tooling experience. FDE rewards exactly
that mix. Standard SWE screens undervalue it; FDE screens prize it.

---

## Is it really free to host live? — Yes

| Piece | Free host | Notes |
|---|---|---|
| App + APIs | **Vercel** Hobby | Public `*.vercel.app` URL; custom domain optional |
| Database | **Neon** free | Serverless Postgres + pgvector; sleeps when idle |
| Background jobs | **Inngest** free | No servers to run |
| AI | **Google Gemini** free | Generous free quota; no card |
| Billing | **Stripe** test mode | Free forever in test mode |
| Email | **Resend** free | 3k emails/mo |
| Errors/uptime | **Sentry** + **Better Stack** free | |

**Caveat to know (and to mention in interviews):** free serverless DBs *cold-start*
after inactivity, so the first request can be slow. That's a talking point, not a
problem — you can explain connection pooling and warm-up strategies.

If you later want an always-on backend, **Render** and **Railway** have small free/
trial tiers — but you do **not** need them for this project.

---

## Go-live checklist

- [ ] Live Vercel URL loads with seed demo data
- [ ] Sign-up → create org → invite works on the live URL
- [ ] Tenant isolation verified with two accounts
- [ ] Migrations replay cleanly from an empty DB
- [ ] Background jobs retry on failure
- [ ] Green CI gates merges to `main`
- [ ] Sentry receives errors; Better Stack monitors uptime
- [ ] All secrets in env vars — **nothing** committed
- [ ] README architecture section + Loom demo linked
- [ ] Live URL added to resume + LinkedIn + GitHub profile

---

## How to describe it on your resume / LinkedIn

> **Support Desk AI** — a multi-tenant B2B SaaS (Next.js, TypeScript, Postgres/
> Drizzle, Auth.js, Inngest, pgvector). Built org-scoped RBAC, background-job
> pipelines for document embedding and RAG answer-drafting, Stripe billing with
> webhooks, and a Playwright + Vitest suite gated by GitHub Actions CI. Live: `<url>`

That sentence signals *product engineer*, not *marketing-site developer* — which
is exactly the repositioning you're after.

---

## Curated channels (all free)

- **Code With Antonio** — full multi-tenant SaaS builds (best single match)
- **Web Dev Simplified** — focused fundamentals (Drizzle, auth, SQL)
- **Jack Herrington** — advanced Next.js, RAG, TypeScript patterns
- **Josh tried coding** — modern SaaS stack tutorials
- **Fireship** — 100-second concept primers
- **freeCodeCamp** — long, free, full-course deep dives
- **Official docs** (your primary source): Next.js, Drizzle, Auth.js, Inngest,
  Stripe, Playwright, Sentry
