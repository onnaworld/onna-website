import { useEffect, useState } from "react";
import IntroAnimation from "./IntroAnimation";

const BIO = `ONNA is an independent creative production company based in New York and Dubai. Working across fashion, luxury, hospitality, and culture, the studio produces campaigns, films, photography, and branded content designed to translate across international markets.`;

const NAV_LINKS = ["Work", "Projects", "Information", "Careers"];

const FONT = "Unica77, \"Helvetica Neue\", Helvetica, Arial, sans-serif";

function App() {
  const [showBio, setShowBio] = useState(false);
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    if (!showBio) return;
    const t = setTimeout(() => setShowNav(true), 500);
    return () => clearTimeout(t);
  }, [showBio]);

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <IntroAnimation onSettled={() => setShowBio(true)} />

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "28px 48px",
          fontFamily: FONT,
          opacity: showNav ? 1 : 0,
          transform: showNav ? "translateY(0)" : "translateY(-10px)",
          transition: "opacity 450ms ease, transform 450ms ease",
          zIndex: 40,
        }}
      >
        <img src="/onna-wordmark.png" alt="ONNA" style={{ width: 90 }} />
        <div style={{ display: "flex", gap: 36 }}>
          {NAV_LINKS.map((label) => (
            <span
              key={label}
              style={{
                fontSize: 14,
                letterSpacing: "0.04em",
                color: "#111",
                cursor: "pointer",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </nav>

      <p
        style={{
          position: "fixed",
          top: 110,
          left: 48,
          width: "min(620px, calc(100vw - 96px))",
          margin: 0,
          fontFamily: FONT,
          fontSize: "clamp(28px, 4vw, 48px)",
          lineHeight: 1.3,
          color: "#111",
          opacity: showBio ? 1 : 0,
          transform: showBio ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 450ms ease, transform 450ms ease",
        }}
      >
        {BIO}
      </p>
    </div>
  );
}

export default App;
