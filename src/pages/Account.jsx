import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Account() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("careon_currentUser") || "null");

  // Fix: navigate only in useEffect, never during render
  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  const go = (path) => navigate(path);

  const logout = () => {
    localStorage.removeItem("careon_currentUser");
    navigate("/login");
  };

  // Fix 1: row is <button type="button">, not <div onClick>
  // Fix 4: emoji icons get aria-hidden="true"
  const row = (icon, label, path) => (
    <button
      type="button"
      onClick={() => go(path)}
      aria-label={`${label} - open`}
      style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 0", background: "#fff", border: "none", borderBottom: "1px solid #F1F5F9", textAlign: "left", cursor: "pointer" }}
    >
      <span aria-hidden="true" style={{ fontSize: 20 }}>{icon}</span>
      <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: "#0F172A" }}>{label}</span>
      <span aria-hidden="true" style={{ color: "#94A3B8" }}>›</span>
    </button>
  );

  return (
    <>
      {/* Fix 5: focus + reduced-motion without a CSS file */}
      <style>{`
        .account-page button:focus-visible {
          outline: 3px solid #1E2A78;
          outline-offset: 2px;
        }
        @media (prefers-reduced-motion: reduce) {
          .account-page * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      <div className="account-page" style={{ padding: 16, paddingBottom: 100, fontFamily: "Lato", background: "#fff", minHeight: "100vh" }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#1E2A78", margin: 0 }}>
          Hi, {user.name || "Smija"}
        </h1>
        <p style={{ color: "#64748B", fontSize: 14, margin: "6px 0 20px" }}>{user.phone || ""}</p>

        <nav aria-label="Account menu">
          {row("👤", "My Profile", "/profile")}
          {row("📅", "My Bookings", "/bookings")}
          {row("❤️", "Favourites", "/favourites")}
          {row("⚙️", "Settings", "/settings")}
        </nav>

        {/* Fix 3: logout is a real button with clear label */}
        <button
          type="button"
          onClick={logout}
          style={{ width: "100%", marginTop: 24, padding: "14px", borderRadius: 12, border: "1px solid #FECACA", background: "#FEF2F2", color: "#DC2626", fontWeight: 700, cursor: "pointer" }}
        >
          Logout
        </button>
      </div>
    </>
  );
}