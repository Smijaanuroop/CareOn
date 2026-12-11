import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ComingSoon from "./pages/ComingSoon";
import CareAiLite from "./pages/CareAiLite";
import ConsultChoice from "./pages/ConsultChoice";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="phone-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/consult" element={<ConsultChoice />} />
          <Route path="/find-doctors" element={<ComingSoon title="Find Doctors" />} />
          <Route path="/video-consult" element={<ComingSoon title="Video Consult" />} />
          <Route path="/account" element={<ComingSoon title="Account" />} />
          <Route path="/consult/:name" element={<ComingSoon title="Consult Choice" />} />
          <Route path="/care-ai-lite" element={<CareAiLite />} />
          <Route path="/surgeries" element={<ComingSoon title="Plan Surgeries" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;