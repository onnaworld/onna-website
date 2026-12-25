// POST /api/careers — Careers page submissions (role applications and
// general roster submissions share one table; `role` is null for a
// general submission). Table is created on first call, so there's no
// separate migration step beyond provisioning the database itself.
import { requireDb } from "./_db.js";
import { sendNotification, row } from "./_email.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Mirrors ApplyForm.jsx's client-side check: accepts the scheme if a
// caller includes it (the form doesn't ask for one), strips it, then
// requires a plain www.example.tld shape.
const WWW_RE = /^www\.[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i;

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
  // A specific role application already has role/location fixed by the
  // page it's submitted from; only the general roster submission needs
  // its own free-text role, which is why only that case requires it.
  if (!location && (!role || typeof role !== "string" || !role.trim())) {
    return res.status(400).json({ error: "Role is required." });
  }
  const bareDomain = typeof portfolio === "string" ? portfolio.trim().replace(/^https?:\/\//i, "") : "";
  if (!WWW_RE.test(bareDomain)) {
    return res.status(400).json({ error: "A portfolio link starting with www. is required." });
  }
  const normalizedPortfolio = `https://${bareDomain}`;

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
      VALUES (${name.trim()}, ${email.trim().toLowerCase()}, ${role || null}, ${location || null}, ${normalizedPortfolio}, ${dayRate || null}, ${message || null})
    `;

    // A submission is already saved at this point, so a failed
    // notification email is caught rather than turned into a 500 for
    // the person applying — but it must be awaited: Vercel can freeze
    // the function the instant the response is sent, killing any
    // still-in-flight fetch (this is what was silently dropping the
    // email before — the connection to Resend never got the chance
    // to finish its TLS handshake).
    try {
      await sendNotification({
        subject: `Careers submission: ${role || "General roster"}`,
        html: [
          row("Name", name.trim()),
          row("Email", email.trim().toLowerCase()),
          row("Role", role),
          row("Location", location),
          row("Portfolio", normalizedPortfolio),
          row("Message", message),
        ].join(""),
      });
    } catch (err) {
      console.error("careers notification email failed:", err);
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("careers submission failed:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}
