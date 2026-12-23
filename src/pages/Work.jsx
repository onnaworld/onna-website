import { useState } from "react";
import SiteChrome, { useChromeMetrics } from "../components/SiteChrome";
import ContactSheet from "../components/ContactSheet";

function Work() {
  const [showContent, setShowContent] = useState(false);
  const { CONTENT_MARGIN, CONTENT_TOP, FOOTER_BAR } = useChromeMetrics();

  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "#fff" }}>
      <SiteChrome onReady={() => setShowContent(true)} barColor="#fff" />

      <div
        style={{
          maxWidth: 1440,
          paddingTop: CONTENT_TOP + 24,
          paddingBottom: FOOTER_BAR + 48, // clears the thin fixed footer bar, plus extra breathing room
          paddingLeft: CONTENT_MARGIN,
          paddingRight: CONTENT_MARGIN,
          opacity: showContent ? 1 : 0,
          transform: showContent ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 250ms ease, transform 250ms ease",
          zoom: 0.9,
        }}
      >
        <ContactSheet />
      </div>
    </div>
  );
}

export default Work;
