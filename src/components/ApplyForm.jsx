import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_RE = /^https?:\/\/.+/i;

// Posts to /api/careers (a Vercel serverless function backed by
// Postgres). Used for both a specific role application (role/location
// set) and the general roster submission (role/location null) — same
// shape, same table, a null role column tells them apart.
function ApplyForm({ role = null, location = null }) {
  const [values, setValues] = useState({ name: "", email: "", portfolio: "", dayRate: "" });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    // noValidate on the form so these render as the site's own inline
    // message instead of the browser's native validation bubble.
    if (!values.name.trim()) {
      setStatus("error");
      setError("Enter your name.");
      return;
    }
    if (!EMAIL_RE.test(values.email)) {
      setStatus("error");
      setError("Enter a valid email address.");
      return;
    }
    if (values.portfolio.trim() && !URL_RE.test(values.portfolio.trim())) {
      setStatus("error");
      setError("Portfolio / resume link must start with http:// or https://");
      return;
    }
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, role, location }),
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
    return <p className="info-body" style={{ color: "#111", margin: 0 }}>Thank you | we've received your submission.</p>;
  }

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 420 }}>
      <div className="form-field">
        <label className="info-micro" htmlFor={`${role || "general"}-name`}>Name</label>
        <input
          id={`${role || "general"}-name`}
          className="form-input"
          type="text"
          value={values.name}
          onChange={set("name")}
        />
      </div>
      <div className="form-field">
        <label className="info-micro" htmlFor={`${role || "general"}-email`}>Email</label>
        <input
          id={`${role || "general"}-email`}
          className="form-input"
          type="email"
          value={values.email}
          onChange={set("email")}
        />
      </div>
      <div className="form-field">
        <label className="info-micro" htmlFor={`${role || "general"}-portfolio`}>Portfolio / resume link</label>
        <input
          id={`${role || "general"}-portfolio`}
          className="form-input"
          type="url"
          placeholder="yourportfolio.com"
          value={values.portfolio}
          onChange={set("portfolio")}
        />
      </div>
      <div className="form-field">
        <label className="info-micro" htmlFor={`${role || "general"}-rate`}>Day rate</label>
        <input
          id={`${role || "general"}-rate`}
          className="form-input"
          type="text"
          value={values.dayRate}
          onChange={set("dayRate")}
        />
      </div>

      {status === "error" && (
        <p className="info-body-muted" style={{ margin: 0, color: "#b3261e" }}>{error}</p>
      )}

      <button type="submit" className="form-submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}

export default ApplyForm;
