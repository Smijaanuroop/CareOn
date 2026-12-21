import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Account.css";

export default function Account() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("careon_currentUser") || "null");

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  const go = (path) => navigate(path);

  const logout = () => {
    localStorage.removeItem("careon_currentUser");
    navigate("/login");
  };

  const row = (icon, label, path) => (
    <button type="button" onClick={() => go(path)} className="account-row">
      <span className="account-row-icon">{icon}</span>
      <span className="account-row-label">{label}</span>
      <span className="account-row-arrow">›</span>
    </button>
  );

  const section = (text) => (
    <h2 className="account-section">{text}</h2>
  );

  return (
    <div className="page account-page">
      <a href="#main-content" className="skip-link">Skip to content</a>

      <div className="top-actions">
        <button type="button" className="home-btn" onClick={() => navigate("/")}>← Home</button>
        <button type="button" className="close-btn" onClick={() => navigate("/")}>✕</button>
      </div>

      <h1 className="sr-only">Account - {user.name}</h1>

      <main id="main-content" tabIndex={-1}>
        <div className="account-header">
          <div className="account-avatar">
            {user.name?.charAt(0)?.toUpperCase() || "S"}
          </div>
          <div className="account-user">
            <p className="account-name">{user.name}</p>
            <p className="account-phone">+91 {user.phone}</p>
          </div>
          <button type="button" onClick={() => go("/edit-profile")} className="account-edit-btn">EDIT</button>
        </div>

        <div className="account-shield">
          <div className="account-shield-title">CareOn SHIELD</div>
          <div className="account-shield-sub">11 Free Hospital Visits &amp; Unlimited GP Video Consultations</div>
        </div>

        {section("My History")}
        <nav>
          {row("📅", "In Person Appointments", "/appointments")}
          {row("📹", "Video Consultations", "/video-consultations")}
          {row("🧪", "Test Bookings", "/test-bookings")}
          {row("💊", "Medicine Orders", "/medicine-orders")}
          {row("👨‍⚕️", "My Doctors", "/my-doctors")}
          {row("📄", "Medical Records", "/medical-records")}
          {row("💳", "Payments & HealthCash", "/payments")}
        </nav>

        {section("Help & Support")}
        <nav>
          {row("❓", "Help Center", "/help")}
          {row("🌐", "Explore CareOn", "/")}
          {row("🩺", "Are you a doctor?", "/doctor-join")}
        </nav>

        {section("More")}
        <nav>
          {row("⚙️", "Settings", "/settings")}
          {row("⭐", "Like us? Give us 5 stars", "/rate-us")}
        </nav>

        <button type="button" onClick={logout} className="account-logout-btn">
          Logout
        </button>

        <p className="account-version">CareOn v6.48.10(908)</p>
      </main>
    </div>
  );
}