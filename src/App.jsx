import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import LocationPicker from "./pages/LocationPicker";
import ComingSoon from "./pages/ComingSoon";
import CareAiLite from "./pages/CareAiLite";
import ConsultChoice from "./pages/ConsultChoice";
import DoctorsList from "./pages/DoctorsList";
import VideoSummary from "./pages/VideoSummary";
import DoctorDetails from "./pages/DoctorDetails";
import BottomNav from "./components/BottomNav";
import "./App.css";

function App() {
  const [location, setLocation] = useState(localStorage.getItem("location") || "Whitefield");
  return (
    <BrowserRouter>
      <div className="phone-shell">
        <Routes>
          <Route path="/" element={<Home location={location} setLocation={setLocation} />} />
          <Route path="/location" element={<LocationPicker location={location} setLocation={setLocation} />} />
          <Route path="/consult" element={<ConsultChoice />} />
          <Route path="/in-person" element={<ComingSoon title="In Person" />} />
          <Route path="/find-doctors" element={<ComingSoon title="Find Doctors" />} />
          <Route path="/video-consult" element={<ComingSoon title="Video Consult" />} />
          <Route path="/account" element={<ComingSoon title="Account" />} />
          <Route path="/consult/:name" element={<ComingSoon title="Consult Choice" />} />
          <Route path="/care-ai-lite" element={<CareAiLite />} />
          <Route path="/video-summary" element={<VideoSummary />} />
          <Route path="/surgeries" element={<ComingSoon title="Plan Surgeries" />} />
          <Route path="/doctor/:id" element={<DoctorDetails />} />
          <Route path="/find" element={<DoctorsList />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;