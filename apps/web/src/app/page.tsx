import { getHealth } from "@/lib/api-client";

export default async function Home() {
  const health = await getHealth().catch(() => null);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">
          GoalSignal
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          Monorepo bootstrap is ready
        </h1>
        <p className="mt-3 max-w-xl text-muted">
          Next.js web app, NestJS API, shared types package, and Dockerized
          Postgres are wired up with the same workspace flow as queue-flow.
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm">
        <p className="font-medium">API health</p>
        {health ? (
          <pre className="mt-2 overflow-x-auto text-xs text-muted">
            {JSON.stringify(health, null, 2)}
          </pre>
        ) : (
          <p className="mt-2 text-muted">
            API unavailable. Run <code>npm run db:up</code> and{" "}
            <code>npm run dev</code>.
          </p>
        )}
      </div>
    </main>
  );
}
