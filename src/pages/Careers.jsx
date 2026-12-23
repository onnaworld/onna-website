import { useState } from "react";
import SiteChrome, { useChromeMetrics } from "../components/SiteChrome";
import EmailLink from "../components/EmailLink";

// System font — avoids the Unica77 trial's missing glyphs (@, :, &, —)
// found on the Privacy/Information pages.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

const CONTACT_EMAIL = "hello@onnaproduction.com";

const ROLES = [
  {
    title: "Freelance Producer",
    location: "New York",
    type: "Freelance",
    overview:
      "We are looking for an experienced Freelance Producer to lead end-to-end commercial, editorial, and hospitality productions across New York and the US. You will work directly with the Executive Producer to deliver seamless, high-craft shoots on budget and on schedule.",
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
    applySubject: "Application | Freelance Producer, New York",
  },
  {
    title: "Freelance Producer",
    location: "Dubai",
    type: "Freelance",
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
    applySubject: "Application | Freelance Producer, Dubai",
  },
];

const DIVIDER = { borderTop: "1px solid #eaeaea" };

// Pre-filled message body for applications and roster submissions.
const APPLY_BODY = "Name:\nBased in:\nPortfolio / website:\nDay rate:\n\nPlease attach your CV.\n";

function RoleRow({ role, isOpen, onToggle }) {
  return (
    <div className="role-row" style={DIVIDER} onClick={onToggle}>
      <div className="role-row-head">
        <div className="role-title">{role.title}</div>
        <div className="role-meta">
          {role.location} | {role.type}
        </div>
        <div className="role-action">{isOpen ? "Close –" : "View Role +"}</div>
      </div>

      <div className={`role-expand${isOpen ? " open" : ""}`}>
        <div>
          <div className="role-expand-inner" onClick={(e) => e.stopPropagation()}>
            <div style={{ maxWidth: 900 }}>
              <h4 className="info-micro" style={{ margin: "0 0 12px" }}>
                Overview
              </h4>
              <p className="info-body" style={{ margin: "0 0 32px" }}>{role.overview}</p>

              <h4 className="info-micro" style={{ margin: "0 0 12px" }}>
                Key Responsibilities
              </h4>
              <ul className="info-body" style={{ margin: "0 0 32px", padding: "0 0 0 24px" }}>
                {role.responsibilities.map((r) => (
                  <li key={r} style={{ marginBottom: 8 }}>{r}</li>
                ))}
              </ul>

              <h4 className="info-micro" style={{ margin: "0 0 12px" }}>
                What We Look For
              </h4>
              <ul className="info-body" style={{ margin: "0 0 36px", padding: "0 0 0 24px" }}>
                {role.lookFor.map((r) => (
                  <li key={r} style={{ marginBottom: 8 }}>{r}</li>
                ))}
              </ul>

              <EmailLink subject={role.applySubject} body={APPLY_BODY} className="email-link" style={{ fontWeight: 600 }}>
                {role.applyLabel} &rarr;
              </EmailLink>
              {/* Copy-on-click carries no subject, so show the one to use. */}
              <div className="info-body-muted" style={{ marginTop: 8 }}>
                Subject: {role.applySubject}
              </div>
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
  const { CONTENT_MARGIN, CONTENT_TOP, FOOTER_BAR, isMobile } = useChromeMetrics();
  // Mobile: tightened section gaps, no "Role / Location/Type / Status"
  // header (redundant once each role already shows that inline).
  // Desktop keeps the original spacing and header row.
  const sectionGap = isMobile ? 32 : 56;
  const rowGap = isMobile ? 32 : 48;

  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "#FAF9F6", fontFamily: FONT }}>
      <SiteChrome onReady={() => setShowContent(true)} barColor="#FAF9F6" />

      <div
        style={{
          maxWidth: 1200,
          paddingTop: CONTENT_TOP + 24,
          paddingBottom: FOOTER_BAR + 48,
          paddingLeft: CONTENT_MARGIN,
          paddingRight: CONTENT_MARGIN,
          opacity: showContent ? 1 : 0,
          transform: showContent ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 250ms ease, transform 250ms ease",
        }}
      >
        {/* Row 1 — About */}
        <div className="info-grid">
          <div className="strip-label">01. About</div>
          <p className="info-about">
            We are constantly seeking high-level creative and technical talent who operate at the intersection of
            precision and cinematic storytelling. Whether you are based in New York, Dubai, or globally, we look for
            individuals who prioritize the integrity of the process as much as the quality of the outcome.
          </p>
        </div>

        <div style={{ ...DIVIDER, margin: `${sectionGap}px 0 0` }} />

        {/* Row 2 — Open Roles (same 3-column sub-grid as Information's Pillars) */}
        <div className="info-grid" style={{ marginTop: rowGap }}>
          <div className="strip-label">02. Open Roles</div>
          <div>
            {!isMobile && (
              <div className="role-row-head" style={{ padding: "0 0 16px" }}>
                <div className="info-micro">Role</div>
                <div className="info-micro">Location / Type</div>
                <div className="info-micro">Status</div>
              </div>
            )}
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

        <div style={{ ...DIVIDER, margin: `${sectionGap}px 0 0` }} />

        {/* Row 3 — General (inquiries + portfolio submissions) */}
        <div className="info-grid" style={{ marginTop: rowGap, marginBottom: rowGap }}>
          <div className="strip-label">03. General</div>
          <div>
            <p className="info-body-muted" style={{ maxWidth: 760, margin: "0 0 20px" }}>
              We are always expanding our global roster of line producers, production coordinators, art buyers,
              casting directors, and crew across New York, Dubai, and international shoot locations.
            </p>
            <p className="info-body-muted" style={{ margin: "0 0 6px" }}>
              Please send your CV, portfolio &amp; day rate to:
            </p>
            <EmailLink subject="Roster Submission | [Role, City]" body={APPLY_BODY} className="email-link">
              {CONTACT_EMAIL}
            </EmailLink>
            <div className="info-body-muted" style={{ marginTop: 8 }}>
              Subject: Roster Submission | [Role, City]
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Careers;
