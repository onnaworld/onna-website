import { useState } from "react";

// Posts to /api/subscribe — email capture only, no sending capability
// here by design. Single inline field + button.
function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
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
    return <p className="info-body" style={{ color: "#111", margin: 0 }}>You're on the list.</p>;
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 360 }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 16 }}>
        <div className="form-field" style={{ flex: 1 }}>
          <label className="info-micro" htmlFor="mailer-email">Join our mailing list</label>
          <input
            id="mailer-email"
            className="form-input"
            type="email"
            required
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button type="submit" className="form-submit" disabled={status === "submitting"} style={{ marginBottom: 1 }}>
          {status === "submitting" ? "..." : "Subscribe"}
        </button>
      </div>
      {status === "error" && (
        <p className="info-body-muted" style={{ margin: 0, color: "#b3261e" }}>{error}</p>
      )}
    </form>
  );
}

export default SubscribeForm;
