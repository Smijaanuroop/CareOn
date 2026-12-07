import { Link, useLocation } from "react-router-dom";
import "./BottomNav.css";

function BottomNav() {
  const loc = useLocation();
  return (
    <div className="bottom-nav">
      <Link to="/" className={loc.pathname === "/" ? "nav-item active" : "nav-item"}>🏠<span>Home</span></Link>
      <Link to="/find-doctors" className={loc.pathname === "/find-doctors" ? "nav-item active" : "nav-item"}>🩺<span>In-Person</span></Link>
      <Link to="/video-consult" className={loc.pathname === "/video-consult" ? "nav-item active" : "nav-item"}>📹<span>Video Consult</span></Link>
      <Link to="/account" className={loc.pathname === "/account" ? "nav-item active" : "nav-item"}>👤<span>Account</span></Link>
    </div>
  );
}
export default BottomNav;