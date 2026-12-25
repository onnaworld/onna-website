import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// www.example.com, www.example.co.uk, www.example.net/path — any TLD,
// optional path. The scheme is never typed; we prepend https:// for
// them, both for display back and for what actually gets submitted.
const WWW_RE = /^www\.[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i;

function normalizePortfolio(value) {
  return value.trim().replace(/^https?:\/\//i, "");
}

// Posts to /api/careers (a Vercel serverless function backed by
// Postgres). Used for both a specific role application (role/location
// set) and the general roster submission (role/location null) — same
// shape, same table, a null role column tells them apart.
function ApplyForm({ role = null, location = null }) {
  const [values, setValues] = useState({ name: "", email: "", portfolio: "", roleInterest: "" });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");

  // A specific role application already knows its role (passed in as
  // the role prop, fixed); the general roster submission doesn't, so
  // it gets its own free-text field for it instead.
  const isGeneral = !role;

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    // noValidate on the form so these render as the site's own inline
    // message instead of the browser's native validation bubble.
    if (isGeneral && !values.roleInterest.trim()) {
      setStatus("error");
      setError("Please enter a role.");
      return;
    }
    if (!values.name.trim()) {
      setStatus("error");
      setError("Please enter your name.");
      return;
    }
    if (!EMAIL_RE.test(values.email)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }
    const portfolio = normalizePortfolio(values.portfolio);
    if (!WWW_RE.test(portfolio)) {
      setStatus("error");
      setError("Please enter a portfolio link starting with www. (e.g. www.yoursite.com)");
      return;
    }
    setStatus("submitting");
    setError("");
    try {
      const { roleInterest, ...rest } = values;
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...rest, portfolio: `https://${portfolio}`, role: isGeneral ? roleInterest.trim() || null : role, location }),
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
    return <p className="info-body" style={{ color: "#111", margin: 0, lineHeight: "normal" }}>Thank you | we've received your submission.</p>;
  }

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 4, maxWidth: 560 }}>
      {isGeneral && (
        <div className="form-row">
          <input
            aria-label="Role"
            placeholder="Role"
            className="form-input"
            type="text"
            value={values.roleInterest}
            onChange={set("roleInterest")}
          />
        </div>
      )}
      <div className="form-row">
        <input
          aria-label="Name"
          placeholder="Name"
          className="form-input"
          type="text"
          value={values.name}
          onChange={set("name")}
        />
      </div>
      <div className="form-row">
        <input
          aria-label="Email"
          placeholder="Email"
          className="form-input"
          type="email"
          value={values.email}
          onChange={set("email")}
        />
      </div>
      <div className="form-row">
        <input
          aria-label="Portfolio"
          placeholder="Portfolio"
          className="form-input"
          type="text"
          value={values.portfolio}
          onChange={set("portfolio")}
        />
      </div>
      {status === "error" && (
        <p className="info-body-muted" style={{ margin: "12px 0 0" }}>{error}</p>
      )}

      <button type="submit" className="form-submit" disabled={status === "submitting"} style={{ marginTop: 16 }}>
        {status === "submitting" ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}

export default ApplyForm;
