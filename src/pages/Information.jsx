import { useState } from "react";
import SiteChrome, { useChromeMetrics } from "../components/SiteChrome";
import EmailLink from "../components/EmailLink";

// Content here includes &, @, and : — the Unica77 trial font is missing
// proper glyphs for those (they render as a stray bullet), same issue
// found on the Privacy page. Use the system font for this page's body
// content instead.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

// Distinct from the homepage bio (which already introduces who ONNA is),
// this one is about how the studio works.
const ABOUT = `We turn ambitious ideas into finished work. ONNA leads every production from first budget to final delivery, pairing a trusted network of crews, talent and locations across the Gulf, the United States and beyond with the calm, exacting process that the world's leading luxury and hospitality brands expect.`;

// Registered entities, shown beneath the About copy.
const ENTITIES = [
  { city: "Dubai", name: "ONNA Film TV Radio Production Services LLC", address: "Business Bay, Dubai" },
  { city: "New York", name: "ONNA Production LLC", address: "Brooklyn, New York" },
];

const PILLARS = [
  {
    offer: "Campaign",
    description: "End-to-end production for global fashion, luxury, and hospitality brands.",
    services: ["Creative Production", "Film & Photography", "Art Buying & Casting", "Location Scouting", "Post-Production"],
  },
  {
    offer: "Editorial",
    description: "Story-driven visual content built for print, digital, and cultural platforms.",
    services: ["Content & Editorial", "Concept Development", "Talent Casting", "Branded Content", "Stills & Motion"],
  },
  {
    offer: "Cross-Market",
    description: "Seamless execution built to scale and translate across international territories.",
    services: ["Global Production", "Multi-Market Localization", "Cultural Consultancy", "Unit & Crew Management", "Budgeting & Logistics", "Permitting & Insurance"],
  },
];

const DIVIDER = { borderTop: "1px solid #eaeaea", margin: "56px 0" };

function Information() {
  const [showContent, setShowContent] = useState(false);
  const { CONTENT_MARGIN, CONTENT_TOP, FOOTER_BAR } = useChromeMetrics();

  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "#fff", fontFamily: FONT }}>
      <SiteChrome onReady={() => setShowContent(true)} barColor="#fff" />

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
          <div>
            <p className="info-about">{ABOUT}</p>
            <div className="entities">
              {ENTITIES.map((e) => (
                <div key={e.city}>
                  <div className="info-micro" style={{ marginBottom: 10 }}>{e.city}</div>
                  <div className="info-body" style={{ color: "#111" }}>{e.name}</div>
                  <div className="info-body-muted">{e.address}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={DIVIDER} />

        {/* Row 2 — Contact */}
        <div className="info-grid">
          <div className="strip-label">02. Contact</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <EmailLink subject="Enquiry" className="contact-link">
              hello@onnaproduction.com
            </EmailLink>
            <a
              href="https://www.instagram.com/onnaproduction/"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              Instagram
            </a>
          </div>
        </div>

        <div style={DIVIDER} />

        {/* Row 3 — Pillars */}
        <div className="info-grid">
          <div className="strip-label">03. Pillars</div>
          <div>
            <div className="pillars-head" style={{ marginBottom: 28 }}>
              <div className="info-micro">Offers</div>
              <div className="info-micro">Description</div>
              <div className="info-micro">Services</div>
            </div>
            <div className="pillars">
              {PILLARS.map((p) => (
                <div
                  key={p.offer}
                  className="pillar-row"
                  style={{
                    padding: "24px 0",
                    borderTop: "1px solid #eaeaea",
                  }}
                >
                  <div className="info-heading">{p.offer}</div>
                  <div className="info-body-muted" style={{ paddingRight: 24 }}>{p.description}</div>
                  {/* Plain <ul>: the site-wide list style gives each
                      service the O mark as its bullet. */}
                  <ul className="info-body" style={{ lineHeight: 1.8, margin: 0, padding: 0 }}>
                    {p.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Information;
