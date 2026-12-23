import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Every email / "Apply" link on the site opens this small pop-up instead
// of a bare mailto:. A bare mailto: silently does nothing for anyone
// without a desktop mail app set up (most people who only use Gmail or
// Outlook in a browser), so the pop-up offers each route explicitly:
// Gmail, Outlook, the default mail app, or copying the address. Every
// route arrives pre-addressed to hello@onnaproduction.com with the
// subject (and an optional body template) already filled in.
export const CONTACT_EMAIL = "hello@onnaproduction.com";

const MONO = "\"JetBrains Mono\", \"IBM Plex Mono\", \"SF Mono\", Menlo, Consolas, monospace";
const SANS = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

function routes(subject = "", body = "") {
  const to = CONTACT_EMAIL;
  const s = encodeURIComponent(subject);
  const b = encodeURIComponent(body);
  return [
    { label: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${s}&body=${b}`, external: true },
    { label: "Outlook", href: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${s}&body=${b}`, external: true },
    { label: "Mail app", href: `mailto:${to}?subject=${s}&body=${b}`, external: false },
  ];
}

function EmailPopup({ subject, body, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the address is visible to copy by hand */
    }
  };

  const row = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: "14px 0",
    background: "none",
    border: "none",
    color: "#111",
    fontFamily: SANS,
    fontSize: 16,
    textDecoration: "none",
    textAlign: "left",
    cursor: 'url("/onna-cursor.png") 8 8, pointer',
  };

  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(255,255,255,0.72)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        animation: "emailPopIn 180ms ease",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Email ONNA"
        onClick={(e) => e.stopPropagation()}
        style={{ width: "100%", maxWidth: 420, background: "#FAF9F6", border: "1px solid #111", padding: "22px 24px 8px" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 18 }}>
          <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.03em", textTransform: "uppercase", color: "#111" }}>
            Email ONNA
          </span>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{ background: "none", border: "none", padding: 0, fontFamily: MONO, fontSize: 11, letterSpacing: "0.03em", textTransform: "uppercase", color: "#a3a3a3", cursor: 'url("/onna-cursor.png") 8 8, pointer' }}
          >
            Close
          </button>
        </div>

        <div style={{ fontFamily: SANS, fontSize: 16, color: "#111", marginBottom: 4 }}>{CONTACT_EMAIL}</div>
        {subject && (
          <div style={{ fontFamily: SANS, fontSize: 14, color: "#737373", marginBottom: 18 }}>Subject: {subject}</div>
        )}
        {!subject && <div style={{ marginBottom: 18 }} />}

        {routes(subject, body).map((r) => (
          <a
            key={r.label}
            href={r.href}
            className="email-popup-row"
            {...(r.external ? { target: "_blank", rel: "noreferrer" } : {})}
            onClick={() => setTimeout(onClose, 50)}
            style={row}
          >
            <span>Open in {r.label}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        ))}
        <button onClick={copy} className="email-popup-row" style={row}>
          <span>{copied ? "Copied" : "Copy address"}</span>
          <span aria-hidden="true">{copied ? "✓" : "→"}</span>
        </button>
      </div>
      <style>{`
        @keyframes emailPopIn { from { opacity: 0; } to { opacity: 1; } }
        .email-popup-row { border-top: 1px solid #eaeaea !important; transition: color 200ms ease; }
        .email-popup-row:hover { color: #737373 !important; }
      `}</style>
    </div>,
    document.body
  );
}

// Drop-in replacement for <a href="mailto:...">. Keeps whatever
// className/style the page already gives its email links, so it looks
// exactly as before; only the click behaviour changes.
function EmailLink({ subject, body, children, className, style }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className={className}
        style={style}
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children ?? CONTACT_EMAIL}
      </a>
      {open && <EmailPopup subject={subject} body={body} onClose={() => setOpen(false)} />}
    </>
  );
}

// For running text (Privacy notice): turns every plain-text mention of
// the address inside a string into a pop-up EmailLink.
export function withEmailLinks(text, props = {}) {
  if (typeof text !== "string" || !text.includes(CONTACT_EMAIL)) return text;
  const parts = text.split(CONTACT_EMAIL);
  return parts.flatMap((p, i) =>
    i === 0 ? [p] : [<EmailLink key={i} {...props} />, p]
  );
}

export default EmailLink;
