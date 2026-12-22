import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import Information from "./pages/Information";
import Careers from "./pages/Careers";
import ComingSoon from "./pages/ComingSoon";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/information" element={<Information />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/work" element={<ComingSoon title="Work" />} />
      <Route path="/projects" element={<ComingSoon title="Projects" />} />
    </Routes>
  );
}

export default App;
