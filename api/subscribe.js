// POST /api/subscribe — mailer list signup. Captures email only (no
// sending capability here, by design): export/query this table
// yourself when you want to actually send something. Table is
// created on first call.
import { requireDb } from "./_db.js";
import { sendNotification, row } from "./_email.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email } = req.body || {};

  if (!email || typeof email !== "string" || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "A valid email is required." });
  }

  try {
    const sql = requireDb();

    await sql`
      CREATE TABLE IF NOT EXISTS mailer_subscribers (
        id SERIAL PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    await sql`
      INSERT INTO mailer_subscribers (email)
      VALUES (${email.trim().toLowerCase()})
      ON CONFLICT (email) DO NOTHING
    `;

    // Awaited, not fire-and-forget — see the comment in careers.js:
    // an un-awaited fetch can get killed mid-connection the instant
    // this function returns its response.
    try {
      await sendNotification({
        subject: "New mailing list subscriber",
        html: row("Email", email.trim().toLowerCase()),
      });
    } catch (err) {
      console.error("subscribe notification email failed:", err);
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("subscribe failed:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}
