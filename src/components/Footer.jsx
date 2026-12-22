import { Link } from "react-router-dom";
import { FONT } from "../font";

function Footer() {
  return (
    <>
      <div
        className="home-nav-link"
        style={{
          position: "fixed",
          bottom: 28,
          left: 56,
          fontFamily: FONT,
          color: "#111",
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
          bottom: 28,
          right: 56,
          fontFamily: FONT,
          color: "#111",
          textDecoration: "none",
          zIndex: 40,
        }}
      >
        Privacy Policy
      </Link>
    </>
  );
}

export default Footer;
