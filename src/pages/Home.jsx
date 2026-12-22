import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import IntroAnimation, { MARGIN, ROW1_TOP, LINE_Y, HEADINGS_TOP, HEADINGS_RIGHT } from "../IntroAnimation";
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

function Home() {
  const [showNav, setShowNav] = useState(false);
  const [showBio, setShowBio] = useState(false);
  const [showShowreel, setShowShowreel] = useState(false);
  const dxb = useClock("Asia/Dubai");
  const nyc = useClock("America/New_York");

  const handleSettled = () => {
    setTimeout(() => setShowNav(true), HEADER_DELAY_MS);
    setTimeout(() => setShowBio(true), BIO_DELAY_MS);
    setTimeout(() => setShowShowreel(true), SHOWREEL_DELAY_MS);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <IntroAnimation onSettled={handleSettled} />

      {/* Row 1 — above the divider line: ONNA alone on the left. The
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

      {/* Permanent static divider — separate from the intro's roll trail,
          fades in with the header and stays for good. */}
      <div
        style={{
          position: "fixed",
          top: LINE_Y,
          left: MARGIN,
          right: MARGIN,
          borderTop: "2px dotted #111",
          opacity: showNav ? 1 : 0,
          transition: "opacity 450ms ease",
          zIndex: 40,
        }}
      />

      {/* Below the divider: Work / Information / Careers, pulled in
          further from the edge than the logo/O. */}
      <div
        style={{
          position: "fixed",
          top: HEADINGS_TOP,
          right: HEADINGS_RIGHT,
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
            className="home-nav-link home-link"
            style={{
              letterSpacing: "0.04em",
              color: "#111",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </Link>
        ))}
      </div>

      <div
        style={{
          position: "fixed",
          top: 420,
          left: MARGIN,
          right: MARGIN,
          display: "flex",
          justifyContent: "space-between",
          gap: 48,
          opacity: showBio ? 1 : 0,
          transform: showBio ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 450ms ease, transform 450ms ease",
        }}
      >
        <p
          className="home-bio"
          style={{
            width: "60%",
            margin: 0,
            fontFamily: FONT,
            lineHeight: 1.35,
            color: "#111",
          }}
        >
          {BIO}
        </p>

        <div style={{ fontFamily: FONT, textAlign: "right", flexShrink: 0 }}>
          <div className="home-nav-link" style={{ color: "#111" }}>
            DXB {dxb}
          </div>
          <div className="home-nav-link" style={{ color: "#111", marginTop: 8 }}>
            NYC {nyc}
          </div>
        </div>
      </div>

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
            maxWidth: 2200,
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
        className="home-nav-link home-link"
        style={{
          position: "fixed",
          bottom: MARGIN,
          right: MARGIN,
          fontFamily: FONT,
          color: "#111",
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
