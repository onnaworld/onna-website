// Shared notification-email sender for every /api route. Uses
// Resend's plain REST API directly (no SDK dependency) — a POST with
// an API key is all it takes.
//
// Until the onnaproduction.com domain is verified in Resend, the
// "from" address must be their shared onboarding@resend.dev sender;
// once verified, swap RESEND_FROM to an address on your own domain
// (e.g. "ONNA <notifications@onnaproduction.com>") for better
// deliverability.
const NOTIFY_TO = "hello@onnaproduction.com";
const DEFAULT_FROM = "ONNA Website <onboarding@resend.dev>";

export async function sendNotification({ subject, html }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("No RESEND_API_KEY set — skipping notification email.");
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || DEFAULT_FROM,
      to: NOTIFY_TO,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    // Logged, not thrown: a failed notification email should never
    // take down the actual form submission it's attached to.
    console.error("Resend notification failed:", res.status, await res.text().catch(() => ""));
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

export function row(label, value) {
  if (!value) return "";
  return `<p style="margin:0 0 8px"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`;
}
