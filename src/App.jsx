import { useState } from "react";
import IntroAnimation from "./IntroAnimation";

const BIO = `ONNA is an independent creative production company based in New York and Dubai. Working across fashion, luxury, hospitality, and culture, the studio produces campaigns, films, photography, and branded content designed to translate across international markets.`;

function App() {
  const [showAsset, setShowAsset] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <IntroAnimation onSettled={() => setShowAsset(true)} />

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <p
          style={{
            width: "min(640px, 100%)",
            margin: 0,
            fontFamily: "Unica77, \"Helvetica Neue\", Helvetica, Arial, sans-serif",
            fontSize: "clamp(18px, 2.4vw, 26px)",
            lineHeight: 1.5,
            textAlign: "center",
            color: "#111",
            opacity: showAsset ? 1 : 0,
            transform: showAsset ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 450ms ease, transform 450ms ease",
          }}
        >
          {BIO}
        </p>
      </div>
    </div>
  );
}

export default App;
