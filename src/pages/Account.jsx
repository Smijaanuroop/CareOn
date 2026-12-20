import { useNavigate } from "react-router-dom";

export default function Account() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("careon_currentUser") || "null");

  // If not logged in -> go to Login, don't show 404
  if (!user) {
    navigate("/login");
    return null;
  }

  const go = (path) => navigate(path);

  const row = (icon, label, path) => (
    <button
      onClick={() => go(path)}
      style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 0", background: "#fff", border: "none", borderBottom: "1px solid #F1F5F9", textAlign: "left", cursor: "pointer" }}
    >
      <span style={{ fontSize: 20 }}>{icon}</span>
      <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: "#0F172A" }}>{label}</span>
      <span style={{ color: "#94A3B8" }}>›</span>
    </button>
  );

  return (
    <div style={{ padding: 16, paddingBottom: 100, fontFamily: "Lato", background: "#fff", minHeight: "100vh" }}>
      {/* Header - Figma Style */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#202D81", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800 }}>
          {user.name?.charAt(0)?.toUpperCase() || "S"}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#0F172A" }}>{user.name}</div>
          <div style={{ fontSize: 13, color: "#64748B" }}>+91 {user.phone}</div>
        </div>
        <button onClick={() => go("/edit-profile")} style={{ padding: "8px 16px", borderRadius: 20, border: "1px solid #202D81", background: "#fff", color: "#202D81", fontWeight: 700 }}>EDIT</button>
      </div>

      {/* SHIELD Banner - Figma */}
      <div style={{ marginTop: 16, background: "#0F2A5A", color: "#fff", borderRadius: 16, padding: 16 }}>
        <div style={{ fontWeight: 800 }}>CareOn SHIELD</div>
        <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>11 Free Hospital Visits & Unlimited GP Video Consultations</div>
      </div>

      {/* My History */}
      <div style={{ fontSize: 13, fontWeight: 800, color: "#64748B", marginTop: 20 }}>My History</div>
      {row("📅", "In Person Appointments", "/appointments")}
      {row("📹", "Video Consultations", "/video-consultations")}
      {row("🧪", "Test Bookings", "/test-bookings")}
      {row("💊", "Medicine Orders", "/medicine-orders")}
      {row("👨‍⚕️", "My Doctors", "/my-doctors")}
      {row("📄", "Medical Records", "/medical-records")}
      {row("💳", "Payments & HealthCash", "/payments")}

      {/* Help & Support */}
      <div style={{ fontSize: 13, fontWeight: 800, color: "#64748B", marginTop: 20 }}>Help & Support</div>
      {row("❓", "Help Center", "/help")}
      {row("🌐", "Explore CareOn", "/")}
      {row("🩺", "Are you a doctor?", "/doctor-join")}

      {/* More */}
      <div style={{ fontSize: 13, fontWeight: 800, color: "#64748B", marginTop: 20 }}>More</div>
      {row("⚙️", "Settings", "/settings")}
      {row("⭐", "Like us? Give us 5 stars", "/rate-us")}

      <p style={{ textAlign: "center", fontSize: 12, color: "#94A3B8", marginTop: 20 }}>CareOn v6.48.10(908)</p>
    </div>
  );
}