import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import { MARGIN, LOGO_LEFT, CONTENT_TOP } from "../IntroAnimation";

const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

const CATEGORIES = ["All", "Hospitality", "Editorial", "Commercial"];

const PROJECTS = [
  { title: "One&Only, Moonlight Basin", category: "Hospitality" },
  { title: "Bvlgari × Vogue Arabia", category: "Editorial" },
  { title: "Nike Vomero Launch", category: "Commercial" },
  { title: "Jumeirah, Al Bahar Villas", category: "Hospitality" },
  { title: "JA Resort — Maldives & Dubai", category: "Hospitality" },
  { title: "Cipriani, Mr. C Residence", category: "Hospitality" },
  { title: "Mastercard × SailGP — Luís Figo", category: "Commercial" },
  { title: "Vogue Arabia — March & April", category: "Editorial" },
  { title: "Columbia — Ramadan Activation", category: "Commercial" },
  { title: "Amansamar — Saudi Arabia", category: "Hospitality" },
];

function Work() {
  const [filter, setFilter] = useState("All");
  const [showContent, setShowContent] = useState(false);
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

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
        <div style={{ display: "flex", gap: 28, borderBottom: "1px solid #eaeaea", paddingBottom: 16, marginBottom: 8 }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className="info-label"
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                fontFamily: FONT,
                color: filter === c ? "#111111" : "#a3a3a3",
                transition: "color 200ms ease",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {visible.map((p) => (
          <div
            key={p.title}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              borderBottom: "1px solid #eaeaea",
              padding: "22px 0",
            }}
          >
            <div className="info-heading">{p.title}</div>
            <div className="info-label">{p.category}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Work;
