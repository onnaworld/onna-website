import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import IntroAnimation from "../IntroAnimation";
import { FONT } from "../font";

const BIO = `ONNA is an independent creative production company based in New York and Dubai. Working across fashion, luxury, hospitality, and culture, the studio produces campaigns, films, photography, and branded content designed to translate across international markets.`;

const NAV_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Projects", to: "/projects" },
  { label: "Information", to: "/information" },
  { label: "Careers", to: "/careers" },
];

function Home() {
  const [showBio, setShowBio] = useState(false);
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    if (!showBio) return;
    const t = setTimeout(() => setShowNav(true), 500);
    return () => clearTimeout(t);
  }, [showBio]);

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
          top: 120,
          left: 56,
          width: 760,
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
