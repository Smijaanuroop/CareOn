import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Appointments.css";

export default function Appointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    try {
      // OLD - Doctor appointments, your existing key
      const doctorAppts = JSON.parse(localStorage.getItem("appointments") || "[]").map(a => ({ ...a, _source: "doctor" }));
      // NEW - Surgery bookings, SurgeryForm saves to this key
      const surgeryBookings = JSON.parse(localStorage.getItem("careon_bookings") || "[]").map(b => ({ ...b, _source: "surgery" }));
      // Merge - newest first, remove duplicates by id
      const all = [...surgeryBookings, ...doctorAppts];
      const unique = all.filter((item, i, arr) => arr.findIndex(x => x.id === item.id) === i);
      setAppointments(unique);
    } catch (err) {
      console.log("Appointments load error", err);
      toast.error("Could not load appointments.");
    }
  }, []);

  const handleCancel = (id) => {
    try {
      const target = appointments.find((a) => a.id === id);
      const updated = appointments.filter((a) => a.id !== id);
      // Save back to correct key - surgery goes to careon_bookings, doctor goes to appointments
      if (target?._source === "surgery") {
        const surgeryOnly = updated.filter(a => a._source === "surgery").map(({ _source, ...rest }) => rest);
        localStorage.setItem("careon_bookings", JSON.stringify(surgeryOnly));
      } else {
        const doctorOnly = updated.filter(a => a._source === "doctor").map(({ _source, ...rest }) => rest);
        localStorage.setItem("appointments", JSON.stringify(doctorOnly));
      }
      setAppointments(updated);
      toast.success("Appointment cancelled!");
    } catch (err) {
      console.log("Cancel error", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleShareAppointment = async (appt) => {
    // Surgery share text is different from doctor share text
    const shareText = appt._source === "surgery"
      ? `I just booked ${appt.surgery} surgery in ${appt.city} on CareOn for ${appt.date} at ${appt.time}. You can book also: ${window.location.origin}/surgeries`
      : `I just booked ${appt.doctorName} on CareOn for ${appt.date} at ${appt.time} (${appt.type}). You can book also: ${window.location.origin}/doctor/${appt.doctorId}`;
    const shareUrl = appt._source === "surgery" ? `${window.location.origin}/surgeries` : `${window.location.origin}/doctor/${appt.doctorId}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "CareOn Appointment", text: shareText, url: shareUrl });
      } else {
        await navigator.clipboard.writeText(shareText);
        toast.success("Link copied! Share on WhatsApp");
      }
    } catch (e) {
      if (e.name === "AbortError") return;
      console.log("Share error", e);
      toast.error("Could not share. Please try again.");
    }
  };

  if (appointments.length === 0) {
    return (
      <div className="appointments-page">
        <div className="top-actions">
          <button className="home-btn-light" onClick={() => navigate("/")}>← Home</button>
        </div>
        <div className="empty-box">
          <h2>No Appointments Yet</h2>
          <p>You have not booked any appointments.</p>
          <button className="find-btn" onClick={() => navigate("/in-person")}>Find Doctors</button>
        </div>
      </div>
    );
  }

  return (
    <div className="appointments-page">
      <div className="top-actions">
        <button className="home-btn-light" onClick={() => navigate("/")}>← Home</button>
        <button className="book-btn" onClick={() => navigate("/in-person")}>+ Book New Appointment</button>
      </div>

      <h2>My Appointments ({appointments.length})</h2>
      {appointments.map((a) => (
        <div key={a.id} className="appointment-card">
          {a._source === "surgery" ? (
            <>
              <b>{a.surgery} - {a.city}</b>
              <p>Patient: {a.name} • {a.phone}</p>
              <p>{a.date} • {a.time}</p>
              <p style={{ color: "#065F46", fontWeight: 700 }}>✅ {a.status || "Pending - Expert will call in 15 mins"}</p>
              <div className="card-actions">
                <button className="view-btn" onClick={() => navigate("/surgeries")}>View Surgery</button>
                <button className="cancel-btn" onClick={() => handleCancel(a.id)}>Cancel</button>
                <button className="share-appt-btn" onClick={() => handleShareAppointment(a)}>↗ Share with family</button>
              </div>
            </>
          ) : (
            <>
              <b>{a.doctorName}</b>
              <p>{a.spec} • {a.type} • {a.date} • {a.time}</p>
              <p>{a.clinic} • {a.area} • ₹{a.fees}</p>
              <div className="card-actions">
                <button className="view-btn" onClick={() => navigate(`/doctor/${a.doctorId}`)}>View Doctor</button>
                <button className="cancel-btn" onClick={() => handleCancel(a.id)}>Cancel</button>
                <button className="share-appt-btn" onClick={() => handleShareAppointment(a)}>↗ Share with family</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}