import { useState } from "react";
import { Link } from "react-router-dom";
import IntroAnimation, { MARGIN, ROW1_TOP, HEADINGS_TOP } from "../IntroAnimation";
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

      {/* Row 1 — above the dotted line: ONNA alone on the left. The
          settled O lands here too, on the right, at the same MARGIN. */}
      <img
        src="/onna-wordmark.png"
        alt="ONNA"
        className="home-logo"
        style={{
          position: "fixed",
          top: ROW1_TOP,
          left: MARGIN,
          opacity: showNav ? 1 : 0,
          transform: showNav ? "translateY(0)" : "translateY(-10px)",
          transition: "opacity 450ms ease, transform 450ms ease",
          zIndex: 40,
        }}
      />

      {/* Below the dotted line: Work / Information / Careers, right-aligned
          to the same MARGIN the logo uses on the left. */}
      <div
        style={{
          position: "fixed",
          top: HEADINGS_TOP,
          right: MARGIN,
          display: "flex",
          gap: 36,
          fontFamily: FONT,
          opacity: showNav ? 1 : 0,
          transform: showNav ? "translateY(0)" : "translateY(-10px)",
          transition: "opacity 450ms ease, transform 450ms ease",
          zIndex: 40,
        }}
      >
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

      <p
        className="home-bio"
        style={{
          position: "fixed",
          top: 420,
          left: MARGIN,
          width: "100%",
          maxWidth: `calc(100vw - ${MARGIN * 2}px)`,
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
          paddingTop: "clamp(1040px, 70vw, 1200px)",
          paddingBottom: MARGIN,
          paddingLeft: `clamp(20px, 4vw, ${MARGIN}px)`,
          paddingRight: `clamp(20px, 4vw, ${MARGIN}px)`,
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
          bottom: MARGIN,
          left: MARGIN,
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
          bottom: MARGIN,
          right: MARGIN,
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
