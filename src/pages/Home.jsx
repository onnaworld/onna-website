import { useEffect, useRef, useState } from "react";
import SiteChrome from "../components/SiteChrome";

// The bio text includes "&" — the Unica77 trial font is missing a
// proper glyph for it (renders as a stray dot), same issue documented
// on Information.jsx. System font avoids it.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

const BIO = (
  <>
    ONNA is a creative production company based in <strong>Dubai</strong> and <strong>New York</strong>, working
    across fashion, luxury, hospitality, and culture. We produce stills & motion campaigns, editorials and branded
    content designed to translate across international markets.
  </>
);

function Home() {
  const [revealed, setRevealed] = useState(false);
  const reelRef = useRef(null);

  // Reel is already buffered by now (see below); roll it from the top.
  useEffect(() => {
    const v = reelRef.current;
    if (!revealed || !v) return;
    v.muted = true;
    v.currentTime = 0;
    v.play().catch(() => {});
  }, [revealed]);

  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "#FAF9F6" }}>
      <SiteChrome
        onReady={() => setRevealed(true)}
        textColor="#fff"
        blend="difference"
        invertO
        barColor="transparent"
        leftExtra={
          <p
            className="home-bio"
            style={{ margin: 0, fontFamily: FONT, lineHeight: 1.35, color: "#fff", textAlign: "left" }}
          >
            {BIO}
          </p>
        }
      />

      {/* Mounted from the very first paint (hidden) so the reel downloads
          and buffers while the rolling-O intro plays, instead of only
          starting to load after it. It starts from frame one the moment
          the intro settles. */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 10,
          opacity: 0,
          visibility: revealed ? "visible" : "hidden",
          animation: revealed ? "homeIn 600ms ease forwards" : "none",
        }}
      >
          <video
            ref={reelRef}
            // Phones get a 720p cut (~3 MB instead of ~11 MB) so the reel
            // starts quickly on mobile data; it's still sharp at phone size.
            src={typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches ? "/onna-showreel-mobile.mp4" : "/onna-showreel.mp4"}
            poster="/onna-showreel.jpg"
            preload="auto"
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
