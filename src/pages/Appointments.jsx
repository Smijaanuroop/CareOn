import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Appointments.css";

export default function Appointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("appointments") || "[]");
      setAppointments(saved);
    } catch (err) {
      console.log("Appointments load error", err);
      toast.error("Could not load appointments.");
    }
  }, []);

  const handleCancel = (id) => {
    try {
      const updated = appointments.filter((a) => a.id !== id);
      localStorage.setItem("appointments", JSON.stringify(updated));
      setAppointments(updated);
      toast.success("Appointment cancelled!");
    } catch (err) {
      console.log("Cancel error", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  if (appointments.length === 0) {
    return (
      <div className="appointments-page">
        <div className="empty-box">
          <h2>No Appointments Yet</h2>
          <p>You have not booked any appointments.</p>
          <button className="find-btn" onClick={() => navigate("/find")}>
            Find Doctors
          </button>
        </div>
      </div>
    );
  }

  return (
  <div className="appointments-page">
    <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
      <button onClick={() => navigate("/")} style={{ padding: "8px 14px", borderRadius: "8px", border: "1px solid #ddd", background: "#fff", cursor: "pointer" }}>
        ← Home
      </button>
      <button onClick={() => navigate("/in-person")} style={{ padding: "8px 14px", borderRadius: "8px", border: "none", background: "#7B2FF7", color: "#fff", cursor: "pointer" }}>
        + Book New Appointment
      </button>
    </div>

    <h2>My Appointments ({appointments.length})</h2>
    {appointments.map((a) => (
      <div key={a.id} className="appointment-card">
        <b>{a.doctorName}</b>
        <p>{a.spec} • {a.type} • {a.date} • {a.time}</p>
        <p>{a.clinic} • {a.area} • ₹{a.fees}</p>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => navigate(`/doctor/${a.doctorId}`)} style={{ padding: "8px 14px", borderRadius: "8px", border: "1px solid #7B2FF7", background: "#fff", color: "#7B2FF7", cursor: "pointer" }}>
            View Doctor
          </button>
          <button className="cancel-btn" onClick={() => handleCancel(a.id)}>
            Cancel
          </button>
        </div>
      </div>
    ))}
  </div>
);
}