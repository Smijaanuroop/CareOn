import { useNavigate, useLocation } from 'react-router-dom';
import './BottomNav.css';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="bottom-nav">
      <button className={`nav-item ${location.pathname === '/' ? 'active' : ''}`} onClick={() => navigate('/')}>
        <span>🏠</span><span>Home</span>
      </button>

      <button className={`nav-item ${location.pathname === '/in-person' ? 'active' : ''}`} onClick={() => navigate('/in-person')}>
        <span>👨‍⚕️</span><span>In Person</span>
      </button>

      {/* CENTER - AI AGENT */}
      <button className={`nav-item nav-ai-center ${location.pathname === '/care-ai-lite' ? 'active' : ''}`} onClick={() => navigate('/care-ai-lite')}>
        <span>✨</span>
      </button>

      <button className={`nav-item ${location.pathname === '/video-consult' ? 'active' : ''}`} onClick={() => navigate('/video-consult')}>
        <span>📹</span><span>Video Consult</span>
      </button>

      <button className={`nav-item ${location.pathname === '/account' ? 'active' : ''}`} onClick={() => navigate('/account')}>
        <span>👤</span><span>Account</span>
      </button>
    </div>
  );
}