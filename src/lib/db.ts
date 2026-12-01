import { Pool, type QueryResultRow } from "pg";

const globalForDb = globalThis as unknown as { beritaPool?: Pool };

export function getPool(): Pool {
  if (!globalForDb.beritaPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL belum diset di environment.");
    }
    globalForDb.beritaPool = new Pool({
      connectionString,
      max: 3,
      idleTimeoutMillis: 10_000,
      application_name: "kodelokal-berita",
    });
  }
  return globalForDb.beritaPool;
}

export async function sql<T extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const result = await getPool().query<T>(text, params);
  return result.rows;
}