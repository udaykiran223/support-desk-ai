# Support Desk AI

A multi-tenant, AI-powered support desk. Teams sign up, invite members with
roles, upload help docs, and an AI drafts customer answers grounded in those
docs (RAG). Built as a portfolio project to demonstrate **product engineering**:
relational data modeling, auth + RBAC, background jobs, vector search, billing,
and a CI-gated test suite.

**Live demo:** _add your Vercel URL here once deployed_

## Stack (all free tiers)

| Layer | Tool |
|---|---|
| App | Next.js 14 (App Router) + TypeScript |
| Database | Neon Postgres + pgvector |
| ORM | Drizzle |
| Auth | Auth.js (NextAuth) |
| Background jobs | Inngest |
| AI + embeddings | Google Gemini |
| Billing | Stripe (test mode) |
| Email | Resend |
| Hosting | Vercel |
| Tests / CI | Vitest + Playwright + GitHub Actions |
| Observability | Sentry + Better Stack |

## Getting started

```bash
npm install
cp .env.example .env      # then fill in DATABASE_URL from Neon
npm run db:generate       # create the first SQL migration from schema.ts
npm run db:migrate        # apply it to your Neon database
npm run dev               # http://localhost:3000
```

## Full build guide

See **[BUILD_GUIDE.md](./BUILD_GUIDE.md)** for the complete phase-by-phase plan,
commands, free tutorials, deployment steps, and the go-live checklist.
