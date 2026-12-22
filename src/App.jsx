import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import HomeTest from "./pages/HomeTest";
import Privacy from "./pages/Privacy";
import Information from "./pages/Information";
import Careers from "./pages/Careers";
import Work from "./pages/Work";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home-test" element={<HomeTest />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/information" element={<Information />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/work" element={<Work />} />
      {/* Projects was a duplicate of Work — redirect any old links. */}
      <Route path="/projects" element={<Navigate to="/work" replace />} />
    </Routes>
  );
}

export default App;
