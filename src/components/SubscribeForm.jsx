import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Posts to /api/subscribe — email capture only, no sending capability
// here by design. Single inline field + button.
function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    // noValidate on the form so this renders as the site's own inline
    // message instead of the browser's native validation bubble.
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    // info-body's 1.6 line-height centers the glyph lower inside its
    // own (equal-height) box than the label's default line-height —
    // same box, different-looking baseline. Match the label's.
    return <p className="info-body" style={{ color: "#111", margin: 0, lineHeight: "normal" }}>You're on the list.</p>;
  }

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 360 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
        <input
          id="mailer-email"
          className="form-input"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ flex: 1 }}
        />
        <button type="submit" className="form-submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending" : "Subscribe"}
        </button>
      </div>
      {status === "error" && (
        <p className="info-body-muted" style={{ margin: 0 }}>{error}</p>
      )}
    </form>
  );
}

export default SubscribeForm;
