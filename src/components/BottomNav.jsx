import { useNavigate, useLocation } from 'react-router-dom';
import './BottomNav.css';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="bottom-nav">
      <button className={location.pathname === '/' ? 'active' : ''} onClick={() => navigate('/')}>
        <span>🏠</span><small>Home</small>
      </button>

      <button onClick={() => navigate('/in-person')}>
        <span>👨‍⚕️</span><small>In Person</small>
      </button>

      {/* CENTER - AI AGENT */}
      <button className="nav-ai-center" onClick={() => navigate('/care-ai-lite')}>
        <span>✨</span>
      </button>

      <button onClick={() => navigate('/video-consult')}>
        <span>📹</span><small>Video Consult</small>
      </button>

      <button onClick={() => navigate('/account')}>
        <span>👤</span><small>Account</small>
      </button>
    </div>
  );
}











// import { Link, useLocation } from "react-router-dom";
// import "./BottomNav.css";

// function BottomNav() {
//   const loc = useLocation();
//   return (
//     <div className="bottom-nav">
//       <Link to="/" className={loc.pathname === "/" ? "nav-item active" : "nav-item"}>🏠<span>Home</span></Link>
//       <Link to="/find-doctors" className={loc.pathname === "/find-doctors" ? "nav-item active" : "nav-item"}>🩺<span>In-Person</span></Link>
//       <Link to="/video-consult" className={loc.pathname === "/video-consult" ? "nav-item active" : "nav-item"}>📹<span>Video Consult</span></Link>
//       <Link to="/account" className={loc.pathname === "/account" ? "nav-item active" : "nav-item"}>👤<span>Account</span></Link>
//     </div>
//   );
// }
// export default BottomNav;