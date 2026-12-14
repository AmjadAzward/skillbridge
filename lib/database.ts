import "server-only";
export async function sql<T>(query: string, params: (string | number | null)[] = []): Promise<T | undefined> {
  const db = process.env.DATABASE_URL;
  if (!db) throw Error("Database not configured");
  const response = await fetch("https://" + new URL(db).hostname + "/sql", {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
    headers: {
      "Content-Type": "application/json",
      "Neon-Connection-String": db,
      "Neon-Raw-Text-Output": "true",
    },
    body: JSON.stringify({ query, params: params.map((p) => (p === null ? null : String(p))) }),
  });
  if (!response.ok) throw Error("Database request failed");
  return (await response.json()).rows[0];
}
