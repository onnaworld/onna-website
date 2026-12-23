import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import Information from "./pages/Information";
import Careers from "./pages/Careers";
import Work from "./pages/Work";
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
