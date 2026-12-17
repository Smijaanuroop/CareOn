import NotFound from "./pages/NotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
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
import FindDoctors from "./pages/FindDoctors";
import Appointments from "./pages/Appointments";
import "./App.css";

// LAYOUT - Phone + BottomNav + Outlet - 412 x 917 Android
function Layout() {
  const [location, setLocation] = useState(localStorage.getItem("location") || "Whitefield");
  const { pathname } = useLocation();
  const showNav = ["/", "/in-person", "/video-consult", "/account", "/find-doctors"].includes(pathname);
  return (
    <div className="phone-shell">
     <div className="phone-scroll">\
        <Outlet context={{ location, setLocation }} />
      </div>
      {showNav && <BottomNav />}
    </div>
  );
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* All pages go INSIDE Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/location" element={<LocationPicker />} />
          <Route path="/consult" element={<ConsultChoice />} />
          <Route path="/video-consult" element={<ComingSoon title="Video Consult" />} />
          <Route path="/account" element={<ComingSoon title="Account" />} />
          <Route path="/care-ai-lite" element={<CareAiLite />} />
          <Route path="/video-summary" element={<VideoSummary />} />
          <Route path="/surgeries" element={<ComingSoon title="Plan Surgeries" />} />
          <Route path="/doctor/:id" element={<DoctorDetails />} />
          <Route path="/find" element={<DoctorsList />} />
          <Route path="/in-person" element={<FindDoctors />} />
          <Route path="/appointments" element={<Appointments />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  );
}
export default App;
