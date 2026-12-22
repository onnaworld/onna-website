import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import IntroAnimation from "../IntroAnimation";
import { FONT } from "../font";
import { CATEGORIES, PROJECTS } from "../data/projects";

const BIO = `ONNA is a creative production company based in New York and Dubai. Working across fashion, luxury, hospitality, and culture, the studio produces campaigns, films, photography, and branded content designed to translate across international markets.`;

const NAV_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Information", to: "/information" },
  { label: "Careers", to: "/careers" },
];

function Home() {
  const [showBio, setShowBio] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const visibleProjects = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (!showBio) return;
    const t = setTimeout(() => setShowNav(true), 500);
    return () => clearTimeout(t);
  }, [showBio]);

  useEffect(() => {
    if (!showreelOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setShowreelOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showreelOpen]);

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <IntroAnimation onSettled={() => setShowBio(true)} />

      <nav
        style={{
          position: "fixed",
          top: 72,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 56px",
          fontFamily: FONT,
          opacity: showNav ? 1 : 0,
          transform: showNav ? "translateY(0)" : "translateY(-10px)",
          transition: "opacity 450ms ease, transform 450ms ease",
          zIndex: 40,
        }}
      >
        <img src="/onna-wordmark.png" alt="ONNA" className="home-logo" style={{ flexShrink: 0 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 36, flexShrink: 0 }}>
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="home-nav-link"
              style={{
                letterSpacing: "0.04em",
                color: "#111",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </Link>
          ))}
          <span
            aria-hidden="true"
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              border: "1.5px solid #111",
              flexShrink: 0,
            }}
          />
        </div>
      </nav>

      {/*
        Everything below is normal in-flow content (not position: fixed)
        so it scrolls away with the page instead of permanently
        overlapping the showreel/grid beneath it — only the nav above
        stays pinned, matching every other route's header.
      */}
      <div
        style={{
          paddingTop: 170,
          paddingLeft: "clamp(32px, 4vw, 56px)",
          paddingRight: "clamp(32px, 4vw, 56px)",
          maxWidth: 1440,
          margin: "0 auto",
        }}
      >
        <p
          className="home-bio"
          style={{
            width: 1120,
            maxWidth: "100%",
            margin: 0,
            fontFamily: FONT,
            lineHeight: 1.35,
            color: "#111",
            opacity: showBio ? 1 : 0,
            transform: showBio ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 450ms ease, transform 450ms ease",
          }}
        >
          {BIO}
        </p>

        <div
          style={{
            marginTop: 64,
            paddingBottom: 100,
            opacity: showBio ? 1 : 0,
            transform: showBio ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 600ms ease 150ms, transform 600ms ease 150ms",
          }}
        >
        <div
          onClick={() => setShowreelOpen(true)}
          style={{
            width: "100%",
            maxWidth: 1240,
            aspectRatio: "16 / 9",
            margin: "0 auto",
            position: "relative",
            background: "linear-gradient(135deg, #2b2420 0%, #6b4a33 45%, #caa26a 75%, #e9cfa3 100%)",
            border: "1px solid #eaeaea",
            borderRadius: 2,
            overflow: "hidden",
            cursor: "pointer",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 28px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.18)",
                border: "1px solid rgba(255,255,255,0.5)",
                backdropFilter: "blur(2px)",
                fontFamily: FONT,
                fontSize: 14,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#fff",
              }}
            >
              &#9658; Play Reel
            </span>
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 20px",
              background: "linear-gradient(0deg, rgba(0,0,0,0.55), rgba(0,0,0,0))",
              fontFamily: FONT,
              fontSize: 12,
              letterSpacing: "0.03em",
              color: "rgba(255,255,255,0.85)",
            }}
          >
            <span>Play &middot; Showreel 2026 &middot; 02:34</span>
            <div style={{ flex: 1, margin: "0 24px", height: 2, background: "rgba(255,255,255,0.3)" }}>
              <div style={{ width: "0%", height: "100%", background: "#fff" }} />
            </div>
            <span>02:34 / 02:34 &middot; Fullscreen &middot; Audio</span>
          </div>
        </div>
        </div>

        <div
          style={{
            paddingBottom: 140,
            opacity: showBio ? 1 : 0,
            transform: showBio ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 600ms ease 250ms, transform 600ms ease 250ms",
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

        {visibleProjects.map((p) => (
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

      {showreelOpen && (
        <div
          onClick={() => setShowreelOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
            padding: "clamp(32px, 4vw, 56px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 1200,
              aspectRatio: "16 / 9",
              background: "#111",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontFamily: FONT, fontSize: 15, color: "#aaa" }}>Showreel placeholder</span>
            <button
              onClick={() => setShowreelOpen(false)}
              aria-label="Close"
              style={{
                position: "absolute",
                top: -40,
                right: 0,
                background: "none",
                border: "none",
                color: "#fff",
                fontFamily: FONT,
                fontSize: 15,
                cursor: "pointer",
              }}
            >
              Close &times;
            </button>
          </div>
        </div>
      )}

      <div
        style={{
          position: "fixed",
          bottom: 28,
          left: 56,
          fontFamily: FONT,
          fontSize: 13,
          color: "#777",
          opacity: showNav ? 1 : 0,
          transform: showNav ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 450ms ease, transform 450ms ease",
          zIndex: 40,
        }}
      >
        <span style={{ fontFamily: "\"Helvetica Neue\", Helvetica, Arial, sans-serif" }}>&copy;</span> 2027 ONNA. All rights reserved
      </div>

      <Link
        to="/privacy"
        style={{
          position: "fixed",
          bottom: 28,
          right: 56,
          fontFamily: FONT,
          fontSize: 13,
          color: "#777",
          textDecoration: "none",
          opacity: showNav ? 1 : 0,
          transform: showNav ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 450ms ease, transform 450ms ease",
          zIndex: 40,
        }}
      >
        Privacy Policy
      </Link>
    </div>
  );
}

export default Home;
