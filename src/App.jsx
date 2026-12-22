import { useState } from "react";
import IntroAnimation from "./IntroAnimation";

const BIO = `ONNA is an independent creative production company based in New York and Dubai. Working across fashion, luxury, hospitality, and culture, the studio produces campaigns, films, photography, and branded content designed to translate across international markets.`;

function App() {
  const [showAsset, setShowAsset] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <IntroAnimation onSettled={() => setShowAsset(true)} />

      <p
        style={{
          position: "fixed",
          top: 48,
          left: 48,
          width: "min(620px, calc(100vw - 96px))",
          margin: 0,
          fontFamily: "Unica77, \"Helvetica Neue\", Helvetica, Arial, sans-serif",
          fontSize: "clamp(24px, 3.2vw, 38px)",
          lineHeight: 1.35,
          color: "#111",
          opacity: showAsset ? 1 : 0,
          transform: showAsset ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 450ms ease, transform 450ms ease",
        }}
      >
        {BIO}
      </p>
    </div>
  );
}

export default App;
