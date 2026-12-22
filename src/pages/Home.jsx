import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import IntroAnimation from "../IntroAnimation";
import { FONT } from "../font";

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
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "32px 56px",
          fontFamily: FONT,
          opacity: showNav ? 1 : 0,
          transform: showNav ? "translateY(0)" : "translateY(-10px)",
          transition: "opacity 450ms ease, transform 450ms ease",
          zIndex: 40,
        }}
      >
        <img src="/onna-wordmark.png" alt="ONNA" className="home-logo" style={{ flexShrink: 0 }} />
        <div style={{ display: "flex", gap: 36, flexShrink: 0 }}>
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
        </div>
      </nav>

      <p
        className="home-bio"
        style={{
          position: "fixed",
          top: 140,
          left: 56,
          width: 1120,
          maxWidth: "calc(100vw - 112px)",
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
          paddingTop: "clamp(420px, 42vw, 560px)",
          paddingBottom: 140,
          paddingLeft: "clamp(20px, 4vw, 48px)",
          paddingRight: "clamp(20px, 4vw, 48px)",
          opacity: showBio ? 1 : 0,
          transform: showBio ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 600ms ease 150ms, transform 600ms ease 150ms",
        }}
      >
        <div
          onClick={() => setShowreelOpen(true)}
          style={{
            width: "100%",
            maxWidth: 960,
            aspectRatio: "16 / 9",
            margin: "0 auto",
            background: "#f5f5f5",
            border: "1px solid #eaeaea",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <span style={{ fontFamily: FONT, fontSize: 15, letterSpacing: "0.04em", color: "#737373" }}>
            Showreel &mdash; Play
          </span>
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
            padding: "clamp(20px, 4vw, 48px)",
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
