import NotFound from "./pages/NotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import LocationPicker from "./pages/LocationPicker";
import CareAiLite from "./pages/CareAiLite";
import ConsultChoice from "./pages/ConsultChoice";
import DoctorsList from "./pages/DoctorsList";
import VideoSummary from "./pages/VideoSummary";
import DoctorDetails from "./pages/DoctorDetails";
import BottomNav from "./components/BottomNav";
import FindDoctors from "./pages/FindDoctors";
import Appointments from "./pages/Appointments";
import ConsultDoctor from "./pages/ConsultDoctor";
import Surgeries from "./pages/Surgeries";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Account from "./pages/Account";
import EditPerson from "./pages/EditPerson";
import "./App.css";

// LAYOUT - Phone + BottomNav + Outlet - 412 x 917 Android
function Layout() {
  const [location, setLocation] = useState(localStorage.getItem("location") || "Whitefield");
  const { pathname } = useLocation();
  const showNav = ["/", "/account"].includes(pathname);
  // const showNav = ["/", "/in-person", "/video-consult", "/account", "/find-doctors"].includes(pathname);

  return (
    <div className="phone-shell" style={{ position: "relative" }}>
      <div className="phone-scroll">
        <Outlet context={{ location, setLocation }} />
      </div>
      {showNav && <BottomNav />}

      {/* Toast INSIDE phone-shell, not outside BrowserRouter */}
          <ToastContainer
      position="bottom-center"
      autoClose={5000}
      hideProgressBar
      closeOnClick
      pauseOnHover
      theme="light"
      newestOnTop
      role="alert"
      aria-label="Notifications"
    />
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
          <Route path="/care-ai-lite" element={<CareAiLite />} />
          <Route path="/video-summary" element={<VideoSummary />} />
          <Route path="/doctor/:id" element={<DoctorDetails />} />
          <Route path="/find" element={<DoctorsList />} />
          <Route path="/in-person" element={<FindDoctors />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/consult-doctor" element={<ConsultDoctor />} />
          <Route path="/surgeries" element={<Surgeries />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />
          <Route path="/edit-person" element={<EditPerson />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;