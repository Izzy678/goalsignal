import type { HealthStatus } from "@goalsignal/shared";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export async function getHealth(): Promise<HealthStatus> {
  const res = await fetch(`${API_URL}/api/health`, {
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error("Health check failed");
  }

  return res.json() as Promise<HealthStatus>;
}
