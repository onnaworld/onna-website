import { useState } from "react";
import { Link } from "react-router-dom";
import IntroAnimation, { PAGE_PAD } from "../IntroAnimation";
import { FONT } from "../font";

const BIO = `ONNA is a creative production company based in New York and Dubai. Working across fashion, luxury, hospitality, and culture, the studio produces campaigns, films, photography, and branded content designed to translate across international markets.`;

const NAV_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Information", to: "/information" },
  { label: "Careers", to: "/careers" },
];

// Sequential fade chain once the O settles: header -> bio -> showreel.
const HEADER_DELAY_MS = 150;
const BIO_DELAY_MS = 550;
const SHOWREEL_DELAY_MS = 950;

function Home() {
  const [showNav, setShowNav] = useState(false);
  const [showBio, setShowBio] = useState(false);
  const [showShowreel, setShowShowreel] = useState(false);

  const handleSettled = () => {
    setTimeout(() => setShowNav(true), HEADER_DELAY_MS);
    setTimeout(() => setShowBio(true), BIO_DELAY_MS);
    setTimeout(() => setShowShowreel(true), SHOWREEL_DELAY_MS);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <IntroAnimation onSettled={handleSettled} />

      {/* Sits at the same PAGE_PAD top/right the settled O lands on, so
          "Careers" and the O share the same right margin, and this row
          renders above the dotted roll line instead of underneath it. */}
      <nav
        style={{
          position: "fixed",
          top: PAGE_PAD,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 48,
          padding: `0 ${PAGE_PAD}px`,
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
          top: 300,
          left: PAGE_PAD,
          width: 1400,
          maxWidth: `calc(100vw - ${PAGE_PAD * 2}px)`,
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
          paddingTop: "clamp(920px, 66vw, 1080px)",
          paddingBottom: PAGE_PAD,
          paddingLeft: `clamp(20px, 4vw, ${PAGE_PAD}px)`,
          paddingRight: `clamp(20px, 4vw, ${PAGE_PAD}px)`,
          opacity: showShowreel ? 1 : 0,
          transform: showShowreel ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 600ms ease, transform 600ms ease",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1900,
            aspectRatio: "16 / 9",
            margin: "0 auto",
            position: "relative",
            background: "#111",
            border: "1px solid #eaeaea",
            overflow: "hidden",
          }}
        >
          <video
            src="/onna-showreel.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>

      <div
        className="home-nav-link"
        style={{
          position: "fixed",
          bottom: PAGE_PAD,
          left: PAGE_PAD,
          fontFamily: FONT,
          color: "#111",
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
        className="home-nav-link"
        style={{
          position: "fixed",
          bottom: PAGE_PAD,
          right: PAGE_PAD,
          fontFamily: FONT,
          color: "#111",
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
