import { useState } from "react";
import SiteChrome, { MARGIN, CONTENT_TOP } from "../components/SiteChrome";

// System font — avoids the Unica77 trial's missing glyphs (@, :, &, —)
// found on the Privacy/Information pages.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

const CONTACT_EMAIL = "hello@onnaproduction.com";

const ROLES = [
  {
    title: "Freelance Producer",
    location: "New York",
    type: "Freelance / Project-Based",
    overview:
      "We are looking for an experienced, detail-obsessed Freelance Producer to lead end-to-end commercial, editorial, and hospitality productions across New York and the US. You will work directly with the Executive Producer to deliver seamless, high-craft shoots on budget and on schedule.",
    responsibilities: [
      "Build and manage production budgets, schedules, call sheets, and vendor contracts.",
      "Source and book crew, talent, locations, equipment, and permitting across New York and tri-state.",
      "Run on-set logistics calmly and decisively across stills and motion shoots.",
      "Maintain clear client communication and protect both creative integrity and margin.",
    ],
    lookFor: [
      "4+ years producing fashion, luxury, editorial, or hospitality campaigns.",
      "Strong established black book of NYC crew, studios, and production vendors.",
      "Sharp financial discipline and fluency in line production and cost reconciliation.",
      "Calm under pressure, solution-oriented, and committed to the details.",
    ],
    applyLabel: "Apply for New York",
    applySubject: "Freelance Producer — New York",
  },
  {
    title: "Freelance Producer",
    location: "Dubai",
    type: "Freelance / Project-Based",
    overview:
      "We are looking for a seasoned Freelance Producer based in Dubai to execute luxury, hospitality, fashion, and commercial shoots across the UAE and wider GCC. You will bridge international creative standards with sharp local ground execution.",
    responsibilities: [
      "Manage full-service production budgets, schedules, permits, and customs/carnet logistics across the UAE & GCC.",
      "Assemble trusted local and international crew, casting, locations, and equipment packages.",
      "Oversee on-set operations for multi-day stills and film productions.",
      "Deliver clean wrap books, actualized budgets, and timely vendor reconciliation.",
    ],
    lookFor: [
      "4+ years producing luxury, hospitality, or fashion campaigns in Dubai / GCC.",
      "Deep familiarity with regional permitting (Dubai Film & TV Commission, desert/resort logistics, etc.) and local vendor networks.",
      "Fluent in English (Arabic a plus) with strong cross-cultural communication skills.",
      "High taste level, operational rigor, and steady presence on set.",
    ],
    applyLabel: "Apply for Dubai",
    applySubject: "Freelance Producer — Dubai",
  },
];

const DIVIDER = { borderTop: "1px solid #eaeaea" };

function mailto(subject) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

function RoleRow({ role, isOpen, onToggle }) {
  return (
    <div className="role-row" style={DIVIDER} onClick={onToggle}>
      <div className="role-row-head">
        <div className="role-title">{role.title}</div>
        <div className="role-meta">{role.location}</div>
        <div className="role-meta">{role.type}</div>
        <div className="role-action">
          {isOpen ? "Close –" : "View Role +"}
        </div>
      </div>

      <div className={`role-expand${isOpen ? " open" : ""}`}>
        <div>
          <div className="role-expand-inner" onClick={(e) => e.stopPropagation()}>
            <div style={{ maxWidth: 900 }}>
              <h4 style={{ fontSize: "clamp(16px, 1.3vw, 20px)", color: "#a3a3a3", textTransform: "uppercase", letterSpacing: "0.02em", margin: "0 0 12px" }}>
                Overview
              </h4>
              <p style={{ fontSize: "clamp(19px, 1.7vw, 28px)", lineHeight: 1.6, color: "#333", margin: "0 0 32px" }}>{role.overview}</p>

              <h4 style={{ fontSize: "clamp(16px, 1.3vw, 20px)", color: "#a3a3a3", textTransform: "uppercase", letterSpacing: "0.02em", margin: "0 0 12px" }}>
                Key Responsibilities
              </h4>
              <ul style={{ margin: "0 0 32px", padding: "0 0 0 24px", fontSize: "clamp(19px, 1.7vw, 28px)", lineHeight: 1.6, color: "#333" }}>
                {role.responsibilities.map((r) => (
                  <li key={r} style={{ marginBottom: 8 }}>{r}</li>
                ))}
              </ul>

              <h4 style={{ fontSize: "clamp(16px, 1.3vw, 20px)", color: "#a3a3a3", textTransform: "uppercase", letterSpacing: "0.02em", margin: "0 0 12px" }}>
                What We Look For
              </h4>
              <ul style={{ margin: "0 0 36px", padding: "0 0 0 24px", fontSize: "clamp(19px, 1.7vw, 28px)", lineHeight: 1.6, color: "#333" }}>
                {role.lookFor.map((r) => (
                  <li key={r} style={{ marginBottom: 8 }}>{r}</li>
                ))}
              </ul>

              <a href={mailto(role.applySubject)} className="email-link" style={{ fontWeight: 600 }}>
                {role.applyLabel} &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Careers() {
  const [openIndex, setOpenIndex] = useState(null);
  const [showContent, setShowContent] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: FONT }}>
      <SiteChrome onReady={() => setShowContent(true)} />

      <div
        style={{
          paddingTop: CONTENT_TOP,
          paddingBottom: MARGIN,
          paddingLeft: MARGIN,
          paddingRight: MARGIN,
          opacity: showContent ? 1 : 0,
          transform: showContent ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 450ms ease, transform 450ms ease",
        }}
      >
        {/* Row 1 — Intro */}
        <div className="info-grid">
          <div className="info-label">Careers</div>
          <p className="info-about" style={{ fontWeight: 400 }}>
            We are constantly seeking high-level creative and technical talent who operate at the intersection of
            precision and cinematic storytelling. Whether you are based in New York, Dubai, or globally, we look for
            individuals who prioritize the integrity of the process as much as the quality of the outcome.
          </p>
        </div>

        <div style={{ ...DIVIDER, margin: "72px 0 0" }} />

        {/* Row 2 — Open Roles */}
        <div className="info-grid" style={{ marginTop: 48 }}>
          <div className="info-label">Open Roles</div>
          <div>
            <div className="role-row-head" style={{ padding: "0 0 20px" }}>
              <div className="info-micro">Role</div>
              <div className="info-micro">Location</div>
              <div className="info-micro">Type</div>
              <div className="info-micro">Action</div>
            </div>
            {ROLES.map((role, i) => (
              <RoleRow
                key={role.location}
                role={role}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>

        <div style={{ ...DIVIDER, margin: "72px 0 0" }} />

        {/* Row 3 — Roster */}
        <div className="info-grid" style={{ marginTop: 48 }}>
          <div className="info-label">Roster</div>
          <div>
            <p className="info-body-muted" style={{ maxWidth: 760, margin: "0 0 28px" }}>
              We are always expanding our global roster of line producers, production coordinators, art buyers,
              casting directors, and crew across New York, Dubai, and international shoot locations.
            </p>
            <p className="info-body-muted" style={{ margin: "0 0 8px" }}>
              Please send your CV, portfolio &amp; day rate to:
            </p>
            <a href={mailto("Roster Submission — [Role / City]")} className="email-link">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Careers;
