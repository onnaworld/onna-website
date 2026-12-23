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
          paddingTop: CONTENT_TOP,
          paddingBottom: FOOTER_BAR + 24, // clears the thin fixed footer bar
          paddingLeft: CONTENT_MARGIN,
          paddingRight: CONTENT_MARGIN,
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
