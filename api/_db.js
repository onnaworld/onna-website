// Shared Postgres client for every /api route. Reads whichever
// connection-string env var Vercel's Storage integration injects
// (name varies slightly by provider/vintage), so provisioning a
// database from the dashboard is the only setup step — no code
// change needed here afterwards.
import { neon } from "@neondatabase/serverless";

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.DATABASE_URL_UNPOOLED ||
  process.env.POSTGRES_URL_NON_POOLING;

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
