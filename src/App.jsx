import { useState } from "react";
import IntroAnimation from "./IntroAnimation";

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
        <div
          style={{
            width: "min(900px, 100%)",
            aspectRatio: "16 / 9",
            border: "1.5px dashed #ccc",
            borderRadius: 8,
            background: "#fafafa",
            opacity: showAsset ? 1 : 0,
            transform: showAsset ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 450ms ease, transform 450ms ease",
          }}
        />
      </div>
    </div>
  );
}

export default App;
