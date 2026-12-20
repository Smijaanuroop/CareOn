import { useNavigate, useLocation } from 'react-router-dom';
import './BottomNav.css';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path || (path === '/' && location.pathname === '/home');

  // FIXED - If already on same page, do nothing - Stops duplicate history
  const go = (path) => {
    if (location.pathname !== path) navigate(path);
  };

  return (
    <div className="bottom-nav">
      {/* HOME */}
     <button className={`nav-item ${isActive('/') ? 'active' : ''}`} onClick={() => go('/')}>
       <span style={{ fontSize: "24px", lineHeight: 1 }}>🏠</span>
       <span>Home</span>
     </button>

      {/* IN PERSON - FIXED */}
     <button className={`nav-item ${isActive('/in-person') ? 'active' : ''}`} onClick={() => go('/in-person')}>
       {/* Easiest + Clearest at small size */}
      <span style={{ fontSize: "24px", lineHeight: 1 }}>🩺</span>
      <span>In Person</span>
     </button>

      {/* CENTER - AI AGENT */}
     <button className="nav-ai-center-wrap" onClick={() => go('/care-ai-lite')}>
      <span className="nav-ai-center">
      <svg viewBox="0 0 24 24" fill="white"><path d="M12 2l1.8 5.7L19.5 9.5l-5.7 1.8L12 17l-1.8-5.7L4.5 9.5l5.7-1.8L12 2z" /><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" /></svg>
      </span>
      <span className="nav-ai-label">Care AI</span>
     </button>

      {/* VIDEO */}
     <button className={`nav-item ${isActive('/consult-doctor') ? 'active' : ''}`} onClick={() => go('/consult-doctor')}>
        <span style={{ fontSize: "24px", lineHeight: 1 }}>📹</span>
        <span>Video Consult</span>
     </button>

      {/* ACCOUNT */}
      {/* ACCOUNT - Updated with Auth check */}
     <button
      className={`nav-item ${isActive('/account') || isActive('/login') || isActive('/register') ? 'active' : ''}`}
      onClick={() => {
      const user = JSON.parse(localStorage.getItem("careon_currentUser") || "null");
        if (!user) go('/login'); // Not logged in -> Login page
      else go('/account'); // Logged in -> Account page
      }}
      >
      <span style={{ fontSize: "24px", lineHeight: 1 }}>👤</span>
      <span>Account</span>
     </button>
    </div>
  );
}