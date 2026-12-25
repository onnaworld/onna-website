// Adds a mailing-list subscriber to the Resend Contacts "Mailing
// List" segment, so a real campaign can later be sent to them from
// Resend's dashboard (Audience -> Broadcasts), not just stored in our
// own Postgres table.
const MAILING_LIST_SEGMENT_ID = "ff50ac25-cfde-427f-b37a-ad50c34ad7e0";

export async function addToMailingList(email) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("No RESEND_API_KEY set — skipping Resend contact add.");
    return;
  }

  const res = await fetch("https://api.resend.com/contacts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      unsubscribed: false,
      segments: [{ id: MAILING_LIST_SEGMENT_ID }],
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    // Resend 409s on an email that's already a contact — not a real
    // failure for a resubscribe, just noise.
    if (res.status !== 409) {
      console.error("Resend contact add failed:", res.status, body);
    }
  }
}
