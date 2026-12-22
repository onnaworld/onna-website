import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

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

const LABEL = { fontSize: "clamp(0.75rem, 0.8vw, 0.8125rem)", color: "#a3a3a3", letterSpacing: "-0.02em" };
const MICRO_HEADING = { fontSize: "clamp(0.75rem, 0.8vw, 0.8125rem)", color: "#a3a3a3", letterSpacing: "0.02em", textTransform: "uppercase" };
const BODY = { fontSize: "clamp(0.9375rem, 1.05vw, 1.125rem)", lineHeight: 1.55, color: "#333" };
const DIVIDER = { borderTop: "1px solid #eaeaea" };

function mailto(subject) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

function RoleRow({ role, isOpen, onToggle }) {
  return (
    <div className="role-row" style={DIVIDER} onClick={onToggle}>
      <div className="role-row-head">
        <div className="role-title" style={{ fontSize: "clamp(0.9375rem, 1.05vw, 1.125rem)" }}>{role.title}</div>
        <div style={{ fontSize: "clamp(0.875rem, 0.95vw, 0.9375rem)", color: "#737373" }}>{role.location}</div>
        <div style={{ fontSize: "clamp(0.875rem, 0.95vw, 0.9375rem)", color: "#737373" }}>{role.type}</div>
        <div className="role-action" style={{ fontSize: "clamp(0.875rem, 0.95vw, 0.9375rem)" }}>
          {isOpen ? "Close –" : "View Role +"}
        </div>
      </div>

      <div className={`role-expand${isOpen ? " open" : ""}`}>
        <div>
          <div className="role-expand-inner" onClick={(e) => e.stopPropagation()}>
            <div style={{ maxWidth: 640 }}>
              <h4 style={{ fontSize: 14, color: "#a3a3a3", textTransform: "uppercase", letterSpacing: "0.02em", margin: "0 0 8px" }}>
                Overview
              </h4>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: "#333", margin: "0 0 24px" }}>{role.overview}</p>

              <h4 style={{ fontSize: 14, color: "#a3a3a3", textTransform: "uppercase", letterSpacing: "0.02em", margin: "0 0 8px" }}>
                Key Responsibilities
              </h4>
              <ul style={{ margin: "0 0 24px", padding: "0 0 0 18px", fontSize: 15, lineHeight: 1.6, color: "#333" }}>
                {role.responsibilities.map((r) => (
                  <li key={r} style={{ marginBottom: 6 }}>{r}</li>
                ))}
              </ul>

              <h4 style={{ fontSize: 14, color: "#a3a3a3", textTransform: "uppercase", letterSpacing: "0.02em", margin: "0 0 8px" }}>
                What We Look For
              </h4>
              <ul style={{ margin: "0 0 28px", padding: "0 0 0 18px", fontSize: 15, lineHeight: 1.6, color: "#333" }}>
                {role.lookFor.map((r) => (
                  <li key={r} style={{ marginBottom: 6 }}>{r}</li>
                ))}
              </ul>

              <a href={mailto(role.applySubject)} className="email-link" style={{ fontSize: 15, fontWeight: 600 }}>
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

  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: FONT, letterSpacing: "-0.02em" }}>
      <Nav />

      <div className="page-container" style={{ paddingTop: 140, paddingBottom: 120 }}>
        {/* Row 1 — Intro */}
        <div className="info-grid">
          <div style={LABEL}>Careers</div>
          <div>
            <p style={{ ...BODY, maxWidth: "34rem", margin: 0 }}>
              We are constantly seeking high-level creative and technical talent who operate at the intersection of
              precision and cinematic storytelling. Whether you are based in New York, Dubai, or globally, we look for
              individuals who prioritize the integrity of the process as much as the quality of the outcome.
            </p>
          </div>
        </div>

        <div style={{ ...DIVIDER, margin: "56px 0 0" }} />

        {/* Row 2 — Open Roles */}
        <div className="info-grid" style={{ marginTop: 32 }}>
          <div style={LABEL}>Open Roles</div>
          <div>
            <div className="role-row-head" style={{ padding: "0 0 16px" }}>
              <div style={MICRO_HEADING}>Role</div>
              <div style={MICRO_HEADING}>Location</div>
              <div style={MICRO_HEADING}>Type</div>
              <div style={MICRO_HEADING}>Action</div>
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

        <div style={{ ...DIVIDER, margin: "56px 0 0" }} />

        {/* Row 3 — Roster */}
        <div className="info-grid" style={{ marginTop: 32 }}>
          <div style={LABEL}>Roster</div>
          <div>
            <p style={{ maxWidth: 520, margin: "0 0 20px", fontSize: "clamp(0.875rem, 0.95vw, 1rem)", color: "#737373", lineHeight: 1.6 }}>
              We are always expanding our global roster of line producers, production coordinators, art buyers,
              casting directors, and crew across New York, Dubai, and international shoot locations.
            </p>
            <p style={{ margin: "0 0 4px", fontSize: "clamp(0.875rem, 0.95vw, 1rem)", color: "#737373" }}>
              Please send your CV, portfolio &amp; day rate to:
            </p>
            <a href={mailto("Roster Submission — [Role / City]")} className="email-link" style={{ fontSize: "clamp(0.9375rem, 1.05vw, 1.125rem)" }}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Careers;
