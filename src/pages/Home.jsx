import { useState } from "react";
import SiteChrome from "../components/SiteChrome";
import { FONT } from "../font";

const BIO = (
  <>
    ONNA is a creative production company based in <strong>Dubai</strong> and <strong>New York</strong>, working
    across fashion, luxury, hospitality, and culture. The studio produces campaigns, films, photography, and branded
    content designed to translate across international markets.
  </>
);

function Home() {
  const [revealed, setRevealed] = useState(false);
  // Clocks are rendered by SiteChrome itself; these two are only for
  // nothing here — kept out, SiteChrome owns its own useClock calls.

  return (
    <div style={{ minHeight: "100vh", background: "#FAF9F6" }}>
      <SiteChrome
        onReady={() => setRevealed(true)}
        textColor="#fff"
        blend="difference"
        invertO
        fade={false}
        leftExtra={
          <p
            className="home-bio"
            style={{ margin: 0, fontFamily: FONT, lineHeight: 1.35, color: "#fff", textAlign: "left" }}
          >
            {BIO}
          </p>
        }
      />

      {revealed && (
        <div style={{ position: "fixed", inset: 0, zIndex: 10, opacity: 0, animation: "homeIn 600ms ease forwards" }}>
          <video
            src="/onna-showreel.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          {/* White text needs this to stay legible over bright footage. */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.1) 70%, rgba(0,0,0,0.4) 100%)",
              pointerEvents: "none",
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes homeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default Home;
