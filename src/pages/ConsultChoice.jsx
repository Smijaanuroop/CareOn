import "./ConsultChoice.css";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function ConsultChoice() {
  const [params] = useSearchParams();
  const spec = params.get('spec') || 'General Physician';
  const navigate = useNavigate();

  return (
    <div className="consult-page">
      <span className="consult-back" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>←</span>

      <h1 className="consult-title">
        How would you like to consult your {spec}?
      </h1>

      <div className="consult-card blue-card" onClick={() => navigate(`/find?spec=${encodeURIComponent(spec)}&type=clinic`)} style={{ cursor: "pointer" }}>
        <div className="consult-icon">🏥</div>
        <div>
          <b>Book In-clinic Appointment</b>
          <p>Book an appointment with a top {spec.toLowerCase()} in Bangalore</p>
          <span className="consult-badge">📍 120+ clinics nearby • Today slots</span>
        </div>
        <span className="consult-arrow">›</span>
      </div>
      <div className="consult-card purple-card" onClick={() => navigate(`/video-summary?spec=${encodeURIComponent(spec)}&from=consult-choice`)} style={{ cursor: "pointer" }}>
        <div className="consult-icon">📹</div>
        <div>
          <b>Video Consultation</b>
          <p>Consult with a {spec.toLowerCase()} online now!</p>
          <span className="consult-badge">⚡ Starts at ₹299 • Available in 15 mins</span>
        </div>
        <span className="consult-arrow">›</span>
      </div>

      <p className="consult-footer">100% Verified Specialists • Instant Confirmation</p>
    </div>
  );
}