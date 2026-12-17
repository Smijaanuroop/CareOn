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
      <div className="top-actions">
        <button className="home-btn-light" onClick={() => navigate("/")}>
          ← Home
        </button>
      </div>
      <div className="empty-box">
        <h2>No Appointments Yet</h2>
        <p>You have not booked any appointments.</p>
        <button className="find-btn" onClick={() => navigate("/in-person")}>
          Find Doctors
        </button>
      </div>
    </div>
  );
 }
  return (
  <div className="appointments-page">
    <div className="top-actions">
     <button className="home-btn-light" onClick={() => navigate("/")}>
       ← Home
     </button>
     <button className="book-btn" onClick={() => navigate("/in-person")}>
       + Book New Appointment
     </button>
    </div>

    <h2>My Appointments ({appointments.length})</h2>
    {appointments.map((a) => (
      <div key={a.id} className="appointment-card">
        <b>{a.doctorName}</b>
        <p>{a.spec} • {a.type} • {a.date} • {a.time}</p>
        <p>{a.clinic} • {a.area} • ₹{a.fees}</p>
            <div className="card-actions">
                <button className="view-btn" onClick={() => navigate(`/doctor/${a.doctorId}`)}>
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