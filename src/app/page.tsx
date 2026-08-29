export default function Home() {
  return (
    <main className="wrap">
      <span className="badge">Phase 0 · Scaffold live</span>
      <h1>Support Desk AI</h1>
      <p className="sub">
        A multi-tenant B2B SaaS where teams upload their help docs and an AI
        drafts customer answers grounded in those docs (RAG). Built to learn
        relational modeling, auth &amp; RBAC, background jobs, and CI.
      </p>

      <p className="status">✅ If you can read this on Vercel, Phase 0 is done.</p>

      <ul>
        <li>Phase 1 — Auth.js sign-in + organizations + roles</li>
        <li>Phase 2 — Relational data model (Drizzle migrations)</li>
        <li>Phase 3 — Background jobs (Inngest) + RAG (pgvector + Gemini)</li>
        <li>Phase 4 — Stripe billing + webhooks</li>
        <li>Phase 5 — Vitest + Playwright + GitHub Actions CI + Sentry</li>
        <li>Phase 6 — Landing page, seed demo, architecture write-up</li>
      </ul>
    </main>
  );
}
