import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

// Content here includes &, @, and : — the Unica77 trial font is missing
// proper glyphs for those (they render as a stray bullet), same issue
// found on the Privacy page. Use the system font for this page's body
// content instead.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

const BIO = `ONNA is an independent creative production company based in New York and Dubai. Working across fashion, luxury, hospitality, and culture, the studio produces campaigns, films, photography, and branded content designed to translate across international markets.`;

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
  ["3 Magazine", "Aman", "Amansamar", "Bvlgari", "Charlotte Tilbury"],
  ["Cipriani", "Columbia", "Esquire", "Guess", "Harvey Nichols"],
  ["Hourglass", "JA Resort", "Janu", "Jumeirah", "Mastercard"],
  ["Nike", "One&Only", "Oysho", "Porter", "Vogue Arabia"],
];

const LABEL = { fontSize: "clamp(0.75rem, 0.8vw, 0.8125rem)", color: "#a3a3a3", letterSpacing: "-0.02em" };
const MICRO_HEADING = { fontSize: "clamp(0.75rem, 0.8vw, 0.8125rem)", color: "#a3a3a3", letterSpacing: "0.02em", textTransform: "uppercase", marginBottom: 12 };
const BODY = { fontSize: "clamp(0.9375rem, 1.05vw, 1.125rem)", lineHeight: 1.55, color: "#111" };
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
    return new Intl.DateTimeFormat("en-US", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  } catch {
    return "";
  }
}

function Information() {
  const nyc = useClock("America/New_York");
  const dubai = useClock("Asia/Dubai");

  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: FONT, letterSpacing: "-0.02em" }}>
      <Nav />

      <div className="page-container" style={{ paddingTop: 140, paddingBottom: 120 }}>
        {/* Row 1 — About */}
        <div className="info-grid">
          <div style={LABEL}>About</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24 }}>
            <p style={{ ...BODY, maxWidth: "34rem", margin: 0 }}>{BIO}</p>
            <img
              src="/onna-mark.png"
              alt=""
              style={{ width: "clamp(44px, 5.5vw, 88px)", flexShrink: 0 }}
            />
          </div>
        </div>

        <div style={DIVIDER} />

        {/* Row 2 — Pillars */}
        <div className="info-grid">
          <div style={LABEL}>Pillars</div>
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", columnGap: 24, marginBottom: 20 }}>
              <div style={MICRO_HEADING}>Offers</div>
              <div style={MICRO_HEADING}>Description</div>
              <div style={MICRO_HEADING}>Services</div>
            </div>
            <div className="pillars">
              {PILLARS.map((p) => (
                <div
                  key={p.offer}
                  className="pillar-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    columnGap: 24,
                    padding: "24px 0",
                    borderTop: "1px solid #eaeaea",
                  }}
                >
                  <div style={{ fontSize: "clamp(0.9375rem, 1.05vw, 1.125rem)" }}>{p.offer}</div>
                  <div style={{ fontSize: "clamp(0.875rem, 0.95vw, 0.9375rem)", color: "#737373", paddingRight: 24 }}>{p.description}</div>
                  <div style={{ fontSize: "clamp(0.875rem, 0.95vw, 0.9375rem)", lineHeight: 1.8 }}>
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
          <div style={LABEL}>Clients</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", columnGap: 24, rowGap: 12 }}>
            {CLIENTS.map((col, i) => (
              <div key={i}>
                {col.map((name) => (
                  <div key={name} className="client-name" style={{ fontSize: "clamp(0.9375rem, 1.05vw, 1.0625rem)", lineHeight: 2 }}>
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
          <div style={LABEL}>Contact</div>
          <div>
            <p style={{ margin: "0 0 8px", fontSize: "clamp(0.875rem, 0.95vw, 1rem)", color: "#737373" }}>
              For general inquiries and commissions, please email:
            </p>
            <a href="mailto:hello@onnaproduction.com" className="email-link" style={{ fontSize: "clamp(0.9375rem, 1.05vw, 1.125rem)" }}>
              hello@onnaproduction.com
            </a>
            <p style={{ margin: "20px 0 0", fontSize: "clamp(0.75rem, 0.8vw, 0.8125rem)", color: "#a3a3a3" }}>
              New York &middot; Dubai
              <br />
              NYC {nyc} &middot; DXB {dubai}
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Information;
