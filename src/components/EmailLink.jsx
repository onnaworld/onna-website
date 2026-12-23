import { useEffect, useRef, useState } from "react";

// Every email / "Apply" link on the site: clicking copies
// hello@onnaproduction.com to the clipboard, and the link text rolls up
// to read "Email copied" for a moment before rolling back. No pop-up,
// no mail app launching.
export const CONTACT_EMAIL = "hello@onnaproduction.com";

const COPIED_LABEL = "Email copied";
const HOLD_MS = 1800;
const ROLL = "transform 380ms cubic-bezier(.3,.7,.2,1), opacity 380ms ease";

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    return true;
  } catch {
    // Older browsers / insecure contexts: hidden-textarea fallback.
    try {
      const t = document.createElement("textarea");
      t.value = CONTACT_EMAIL;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      const ok = document.execCommand("copy");
      t.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

// Drop-in replacement for <a href="mailto:...">. Keeps the className and
// style each page already gives its email links. subject/body are
// accepted (older call sites pass them) but no longer used.
// eslint-disable-next-line no-unused-vars
function EmailLink({ subject, body, children, className, style }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async (e) => {
    e.preventDefault();
    if (!(await copyEmail())) {
      // Clipboard fully blocked: fall back to the mail app.
      window.location.href = `mailto:${CONTACT_EMAIL}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), HOLD_MS);
  };

  const label = children ?? CONTACT_EMAIL;

  // Both labels share one grid cell, so the link keeps the width of the
  // longer one and nothing around it shifts. The visible label rolls up
  // and out while the other rolls up and in from below.
  const layer = (shown, from) => ({
    gridArea: "1 / 1",
    whiteSpace: "nowrap",
    transform: shown ? "translateY(0)" : `translateY(${from})`,
    opacity: shown ? 1 : 0,
    transition: ROLL,
  });

  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className={className}
      // gridAutoFlow column + justifyContent start: any ::after a page adds
      // (e.g. the Contact "→" on hover) sits beside the text, not under it.
      style={{ ...style, display: "inline-grid", gridAutoFlow: "column", justifyContent: "start", alignItems: "center", overflow: "hidden", verticalAlign: "bottom" }}
      onClick={onClick}
      aria-label={copied ? `${CONTACT_EMAIL} copied` : `Copy ${CONTACT_EMAIL}`}
      title="Click to copy"
    >
      <span style={layer(!copied, "-100%")}>{label}</span>
      <span aria-hidden={!copied} style={layer(copied, "100%")}>{COPIED_LABEL}</span>
    </a>
  );
}

// For running text (Privacy notice): turns every plain-text mention of
// the address inside a string into a copy-on-click EmailLink.
export function withEmailLinks(text, props = {}) {
  if (typeof text !== "string" || !text.includes(CONTACT_EMAIL)) return text;
  const parts = text.split(CONTACT_EMAIL);
  return parts.flatMap((p, i) =>
    i === 0 ? [p] : [<EmailLink key={i} {...props} />, p]
  );
}

export default EmailLink;
