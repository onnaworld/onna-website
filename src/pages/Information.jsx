import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader";
import { MARGIN, LOGO_LEFT, CONTENT_TOP } from "../IntroAnimation";

// Content here includes &, @, and : — the Unica77 trial font is missing
// proper glyphs for those (they render as a stray bullet), same issue
// found on the Privacy page. Use the system font for this page's body
// content instead.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

const BIO = `ONNA is a creative production company based in Dubai and New York, working across fashion, luxury, hospitality, and culture. The studio produces campaigns, films, photography, and branded content designed to translate across international markets.`;

const PILLARS = [
  {
    offer: "Campaign",
    description: "End-to-end production for global fashion, luxury, and hospitality brands.",
    services: ["Creative Production", "Film & Photography", "Art Buying & Casting", "Location Scouting", "Post-Production"],
  },
  {
    offer: "Editorial",
    description: "Story-driven visual content built for print, digital, and cultural platforms.",
    services: ["Content & Editorial", "Concept Development", "Talent Production", "Branded Content", "Still Life & Motion"],
  },
  {
    offer: "Cross-Market",
    description: "Seamless execution built to scale and translate across international territories.",
    services: ["Global Line Production", "Multi-Market Localization", "Unit & Crew Management", "Budgeting & Logistics", "Permitting & Insurance"],
  },
];

const CLIENTS = [
  ["3 Magazine", "Aman", "Bvlgari", "Cipriani"],
  ["Columbia", "Harvey Nichols", "JA Resort", "Janu"],
  ["Jumeirah", "Mastercard", "Nike", "NOE"],
  ["One&Only", "Oysho", "Vogue Arabia"],
];

const DIVIDER = { borderTop: "1px solid #eaeaea", margin: "56px 0" };

function useClock(timeZone) {
  const [time, setTime] = useState(() => formatTime(timeZone));
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(timeZone)), 30000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

function formatTime(timeZone) {
  try {
    return new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit", hour12: true }).format(new Date());
  } catch {
    return "";
  }
}

function Information() {
  const nyc = useClock("America/New_York");
  const dubai = useClock("Asia/Dubai");
  const [showContent, setShowContent] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: FONT }}>
      <SiteHeader onReady={() => setShowContent(true)} />

      <div
        style={{
          paddingTop: CONTENT_TOP,
          paddingBottom: MARGIN,
          paddingLeft: LOGO_LEFT,
          paddingRight: MARGIN,
          opacity: showContent ? 1 : 0,
          transform: showContent ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 450ms ease, transform 450ms ease",
        }}
      >
        {/* Row 1 — About */}
        <div className="info-grid">
          <div className="info-label">About</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24 }}>
            <p className="info-about">{BIO}</p>
            <img src="/onna-mark.png" alt="" className="info-o-mark" style={{ flexShrink: 0 }} />
          </div>
        </div>

        <div style={DIVIDER} />

        {/* Row 2 — Pillars */}
        <div className="info-grid">
          <div className="info-label">Pillars</div>
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)", columnGap: 24, marginBottom: 20 }}>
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
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)",
                    columnGap: 24,
                    padding: "24px 0",
                    borderTop: "1px solid #eaeaea",
                  }}
                >
                  <div className="info-heading">{p.offer}</div>
                  <div className="info-body-muted" style={{ paddingRight: 24 }}>{p.description}</div>
                  <div className="info-body" style={{ lineHeight: 1.8 }}>
                    {p.services.map((s) => (
                      <div key={s}>{s}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={DIVIDER} />

        {/* Row 3 — Clients */}
        <div className="info-grid">
          <div className="info-label">Clients</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", columnGap: 24, rowGap: 12 }}>
            {CLIENTS.map((col, i) => (
              <div key={i}>
                {col.map((name) => (
                  <div key={name} className="client-name" style={{ lineHeight: 2 }}>
                    {name}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div style={DIVIDER} />

        {/* Row 4 — Contact */}
        <div className="info-grid">
          <div className="info-label">Contact</div>
          <div>
            <p className="info-body-muted" style={{ margin: "0 0 8px" }}>
              For general inquiries and commissions, please email:
            </p>
            <a href="mailto:hello@onnaproduction.com" className="email-link">
              hello@onnaproduction.com
            </a>

            <div className="contact-studios">
              <div>
                <div style={{ fontWeight: 600, color: "#111111", fontSize: 18, marginBottom: 2 }}>New York</div>
                <div className="info-label">Brooklyn</div>
                <div className="info-label">NYC {nyc}</div>
              </div>
              <div>
                <div style={{ fontWeight: 600, color: "#111111", fontSize: 18, marginBottom: 2 }}>Dubai</div>
                <div className="info-label">Business Bay</div>
                <div className="info-label">DXB {dubai}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Information;
