// POST /api/subscribe — mailer list signup. Saved to our own Postgres
// table (system of record) and pushed into Resend's "Mailing List"
// segment, so an actual campaign can be sent to subscribers later
// from Resend's dashboard (Audience -> Broadcasts) without writing
// any send-side code here.
import { requireDb } from "./_db.js";
import { sendNotification, row } from "./_email.js";
import { addToMailingList } from "./_audience.js";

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

    // Both awaited, not fire-and-forget — see the comment in
    // careers.js: an un-awaited fetch can get killed mid-connection
    // the instant this function returns its response.
    try {
      await addToMailingList(email.trim().toLowerCase());
    } catch (err) {
      console.error("subscribe mailing-list add failed:", err);
    }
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
