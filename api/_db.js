// Shared Postgres client for every /api route. Reads whichever
// connection-string env var Vercel's Storage integration injects
// (name varies slightly by provider/vintage), so provisioning a
// database from the dashboard is the only setup step — no code
// change needed here afterwards.
import { neon } from "@neondatabase/serverless";

// Vercel's Storage integration prefixes its env vars with whatever
// "Connection Name" you gave it when connecting the database (e.g.
// "STORAGE" -> STORAGE_DATABASE_URL), so the exact var name isn't
// knowable in advance. Check the plain names first, then search for
// any *_DATABASE_URL / *_POSTGRES_URL var — pooled over unpooled.
function findConnectionString() {
  const env = process.env;
  for (const key of ["DATABASE_URL", "POSTGRES_URL", "POSTGRES_PRISMA_URL"]) {
    if (env[key]) return env[key];
  }
  const keys = Object.keys(env);
  const pooled = keys.find((k) => /_(DATABASE|POSTGRES)_URL$/.test(k) && !/UNPOOLED|NON_POOLING/.test(k));
  if (pooled) return env[pooled];
  const any = keys.find((k) => /_(DATABASE|POSTGRES)_URL/.test(k));
  return any ? env[any] : undefined;
}

const connectionString = findConnectionString();

if (!connectionString) {
  // Thrown inside a handler's try/catch, not at import time, so one
  // missing env var doesn't take down the whole function bundle.
  console.error("No Postgres connection string found in the environment.");
}

export const sql = connectionString ? neon(connectionString) : null;

export function requireDb() {
  if (!sql) {
    throw new Error(
      "Database not configured: no DATABASE_URL/POSTGRES_URL env var. " +
        "Provision Postgres from the Vercel dashboard (Project -> Storage) first."
    );
  }
  return sql;
}
