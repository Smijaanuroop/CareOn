import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ComingSoon from "./pages/ComingSoon";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/find-doctors" element={<ComingSoon title="Find Doctors" />} />
        <Route path="/video-consult" element={<ComingSoon title="Video Consult" />} />
        <Route path="/account" element={<ComingSoon title="Account" />} />
        <Route path="/consult/:name" element={<ComingSoon title="Consult Choice" />} />
        <Route path="/care-ai" element={<ComingSoon title="Care AI" />} />
        <Route path="/surgeries" element={<ComingSoon title="Plan Surgeries" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;