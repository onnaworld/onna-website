import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import IntroAnimation, { MARGIN, LOGO_TOP, LOGO_LEFT, HEADINGS_TOP, HEADINGS_RIGHT } from "../IntroAnimation";
import { FONT } from "../font";

// Shared header/footer chrome for every route — the rolling O, ONNA
// logo, Work/Information/Careers, and the footer. Used by Home and by
// Information/Careers/Work so the O placement, header placement/size,
// and margins are identical everywhere rather than redefined per page.

const NAV_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Information", to: "/information" },
  { label: "Careers", to: "/careers" },
];

function SiteHeader({ onReady }) {
  const { pathname } = useLocation();
  const [showNav, setShowNav] = useState(false);

  const handleSettled = () => {
    setShowNav(true);
    onReady?.();
  };

  return (
    <>
      <IntroAnimation onSettled={handleSettled} />

      {/* Row below the dotted trail/O: ONNA sized down to sit adjacent
          to Work/Information/Careers on the same row. */}
      <img
        src="/onna-wordmark.png"
        alt="ONNA"
        className="home-logo-row2"
        style={{
          position: "fixed",
          top: LOGO_TOP,
          left: LOGO_LEFT,
          opacity: showNav ? 1 : 0,
          transform: showNav ? "translateY(0)" : "translateY(-10px)",
          transition: "opacity 450ms ease, transform 450ms ease",
          zIndex: 40,
        }}
      />

      {/* Same row as the logo: Work / Information / Careers, pulled in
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
            className="home-nav-link home-hover-link"
            style={{
              letterSpacing: "0.04em",
              color: pathname === to ? "#A3A3A3" : "#111",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </Link>
        ))}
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
    </>
  );
}

export default SiteHeader;
