import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import Information from "./pages/Information";
import Careers from "./pages/Careers";
import Work from "./pages/Work";
import Projects from "./pages/Projects";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/information" element={<Information />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/work" element={<Work />} />
      <Route path="/projects" element={<Projects />} />
    </Routes>
  );
}

export default App;
