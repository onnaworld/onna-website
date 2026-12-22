import { Link, useLocation } from "react-router-dom";
import { FONT } from "../font";

const NAV_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Information", to: "/information" },
  { label: "Careers", to: "/careers" },
];

function Nav() {
  const { pathname } = useLocation();

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        fontFamily: FONT,
        zIndex: 40,
        background: "#fff",
      }}
    >
      {/* Docked O, statically in place — subpages skip the center-to-top
          intro and just render with it already parked here. */}
      <img
        src="/onna-mark.png"
        alt=""
        aria-hidden="true"
        style={{ position: "absolute", left: 56, top: 16, width: 44, height: 44 }}
      />
      <div className="nav-shell" style={{ padding: "72px clamp(32px, 4vw, 56px) 32px" }}>
        <Link to="/">
          {/* Same fixed-size classes as Home's nav — a mismatched clamp()
              here vs. fixed px there is what made type visibly shrink when
              navigating from "/" into any other route. */}
          <img src="/onna-wordmark.png" alt="ONNA" className="home-logo" />
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="home-nav-link"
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
          <span
            aria-hidden="true"
            style={{ width: 18, height: 18, borderRadius: "50%", border: "1.5px solid #111", flexShrink: 0 }}
          />
        </div>
      </div>
    </nav>
  );
}

export default Nav;
