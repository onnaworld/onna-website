import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import Information from "./pages/Information";
import Careers from "./pages/Careers";
import Work from "./pages/Work";
import CaseStudy from "./pages/CaseStudy";
import Seo from "./components/Seo";

function App() {
  return (
    <>
    <Seo />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/information" element={<Information />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/work" element={<Work />} />
      {/* Case-study template — not linked from Work's strips yet and not
          in src/seo.js's PAGES (so no sitemap/robots/prerendered SEO
          entry). Reachable by direct URL only until it's ready to go
          live, e.g. /work/moonlight-basin */}
      <Route path="/work/:slug" element={<CaseStudy />} />
      {/* The contact sheet lives at /work (the page actually reachable
          via nav) — keep the old /projects link working. */}
      <Route path="/projects" element={<Navigate to="/work" replace />} />
      {/* Any unknown URL goes home instead of a blank page. */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
}

export default App;
