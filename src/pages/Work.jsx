import { useState } from "react";
import SiteChrome, { MARGIN, CONTENT_TOP } from "../components/SiteChrome";
import ContactSheet from "../components/ContactSheet";

function Work() {
  const [showContent, setShowContent] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <SiteChrome onReady={() => setShowContent(true)} />

      <div
        style={{
          paddingTop: CONTENT_TOP,
          paddingBottom: MARGIN,
          paddingLeft: MARGIN,
          paddingRight: MARGIN,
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
