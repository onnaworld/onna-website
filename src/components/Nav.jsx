import { Link, useLocation } from "react-router-dom";
import { FONT } from "../font";

const NAV_LINKS = [
  { label: "Work", to: "/work" },
  { label: "Projects", to: "/projects" },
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
        <img src="/onna-wordmark.png" alt="ONNA" style={{ width: "clamp(90px, 8vw, 140px)" }} />
      </Link>
      <div style={{ display: "flex", gap: "clamp(20px, 2vw, 32px)" }}>
        {NAV_LINKS.map(({ label, to }) => (
          <Link
            key={label}
            to={to}
            style={{
              fontSize: "clamp(0.75rem, 0.85vw, 0.875rem)",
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
