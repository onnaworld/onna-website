// POST /api/careers — Careers page submissions (role applications and
// general roster submissions share one table; `role` is null for a
// general submission). Table is created on first call, so there's no
// separate migration step beyond provisioning the database itself.
import { requireDb } from "./_db.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, role, location, portfolio, dayRate, message } = req.body || {};

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Name is required." });
  }
  if (!email || typeof email !== "string" || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "A valid email is required." });
  }

  try {
    const sql = requireDb();

    await sql`
      CREATE TABLE IF NOT EXISTS careers_submissions (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        role TEXT,
        location TEXT,
        portfolio TEXT,
        day_rate TEXT,
        message TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    await sql`
      INSERT INTO careers_submissions (name, email, role, location, portfolio, day_rate, message)
      VALUES (${name.trim()}, ${email.trim().toLowerCase()}, ${role || null}, ${location || null}, ${portfolio || null}, ${dayRate || null}, ${message || null})
    `;

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("careers submission failed:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}
