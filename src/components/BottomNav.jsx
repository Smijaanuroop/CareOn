import { useNavigate, useLocation } from 'react-router-dom';
import './BottomNav.css';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path || (path === '/' && location.pathname === '/home');

  return (
    <div className="bottom-nav">
      {/* HOME - House Fill / Duotone - Google Spec */}
      <button className={`nav-item ${isActive('/') ? 'active' : ''}`} onClick={() => navigate('/')}>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2L21.5 10.1V20a1.5 1.5 0 0 1-1.5 1.5H14.5V14.5H9.5v6.5H4A1.5 1.5 0 0 1 2.5 20V10.1L12 2.2Z" /><path d="M12 2.2L21.5 10.1V20a1.5 1.5 0 0 1-1.5 1.5H14.5V14.5H9.5v6.5H4A1.5 1.5 0 0 1 2.5 20V10.1L12 2.2Z" opacity="0.35" /></svg>
        <span>Home</span>
      </button>

      {/* IN PERSON - Stethoscope Regular - Google Spec - FIXED */}
      <button className={`nav-item ${isActive('/in-person') ? 'active' : ''}`} onClick={() => navigate('/in-person')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 3v5.5a3.5 3.5 0 0 0 7 0V6" /><path d="M12.5 6h1.8a3.2 3.2 0 0 1 3.2 3.2v1A4.8 4.8 0 0 1 8 10.2V9.2" /><path d="M9.5 21h2" /><circle cx="10.5" cy="18" r="1.8" /></svg>
        <span>In Person</span>
      </button>

      {/* CENTER - AI AGENT - Sparkles Fill - Google Spec */}
      <button className={`nav-ai-center ${isActive('/care-ai-lite') ? 'active' : ''}`} onClick={() => navigate('/care-ai-lite')}>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9L12 2.5Z" /><path d="M19 14.5l.9 2.6 2.6.9-2.6.9L19 21.5l-.9-2.6-2.6-.9 2.6-.9L19 14.5Z" /></svg>
      </button>

      {/* VIDEO - VideoCamera Regular - Google Spec */}
      <button className={`nav-item ${isActive('/video-consult') ? 'active' : ''}`} onClick={() => navigate('/video-consult')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l4-2.5v9L16 14" /></svg>
        <span>Video Consult</span>
      </button>

      {/* ACCOUNT - User Regular - Google Spec */}
      <button className={`nav-item ${isActive('/account') ? 'active' : ''}`} onClick={() => navigate('/account')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></svg>
        <span>Account</span>
      </button>
    </div>
  );
}