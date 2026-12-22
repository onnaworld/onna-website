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
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "32px clamp(20px, 4vw, 48px)",
        fontFamily: FONT,
        zIndex: 40,
        background: "#fff",
      }}
    >
      <Link to="/">
        {/* Same fixed-size classes as Home's nav — a mismatched clamp()
            here vs. fixed px there is what made type visibly shrink when
            navigating from "/" into any other route. */}
        <img src="/onna-wordmark.png" alt="ONNA" className="home-logo" />
      </Link>
      <div style={{ display: "flex", gap: 36 }}>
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
      </div>
    </nav>
  );
}

export default Nav;
