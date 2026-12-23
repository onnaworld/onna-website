import { useEffect, useState } from "react";
import Lenis from "lenis";
import SiteChrome, { MARGIN, CONTENT_TOP } from "../components/SiteChrome";
import ContactSheet from "../components/ContactSheet";

function Work() {
  const [showContent, setShowContent] = useState(false);

  // Gentle inertial scroll for this page only — weighted, not bouncy.
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <SiteChrome onReady={() => setShowContent(true)} />

      <div
        style={{
          width: "100%",
          maxWidth: 1440,
          margin: "0 auto",
          paddingTop: CONTENT_TOP,
          paddingBottom: MARGIN + 160, // clears the fixed footer's fade band + its own text block
          paddingLeft: "clamp(24px, 4vw, 64px)",
          paddingRight: "clamp(24px, 4vw, 64px)",
          opacity: showContent ? 1 : 0,
          transform: showContent ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 450ms ease, transform 450ms ease",
        }}
      >
        <ContactSheet />
      </div>
    </div>
  );
}

export default Work;
