import Nav from "../components/Nav";
import Footer from "../components/Footer";

// System font — avoids the Unica77 trial's missing glyphs (see Privacy/
// Information pages) for the em dash used below.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

function ComingSoon({ title }) {
  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: FONT, letterSpacing: "-0.02em" }}>
      <Nav />
      <div className="page-container" style={{ paddingTop: 140, paddingBottom: 120 }}>
        <p style={{ fontSize: "clamp(0.9375rem, 1.05vw, 1.125rem)", color: "#737373" }}>{title} — coming soon.</p>
      </div>
      <Footer />
    </div>
  );
}

export default ComingSoon;
