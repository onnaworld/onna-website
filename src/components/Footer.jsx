import { Link } from "react-router-dom";
import { FONT } from "../font";

function Footer() {
  return (
    <>
      <div
        style={{
          position: "fixed",
          bottom: 28,
          left: 56,
          fontFamily: FONT,
          fontSize: 13,
          color: "#777",
          zIndex: 40,
        }}
      >
        <span style={{ fontFamily: "\"Helvetica Neue\", Helvetica, Arial, sans-serif" }}>&copy;</span> 2026 Onna. All rights reserved.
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
          zIndex: 40,
        }}
      >
        Privacy Policy
      </Link>
    </>
  );
}

export default Footer;
