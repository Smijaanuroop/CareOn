import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Appointments.css";

export default function Appointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  // Dedupe by doctor + date + time, NOT just id - same doctor got new id each booking, showed twice
  const getKey = (x) => x._source === "surgery"
    ? `surgery-${x.surgery}-${x.city}-${x.date}-${x.time}`
    : `doctor-${x.doctorName}-${x.date}-${x.time}`;

  useEffect(() => {
    try {
      const doctorAppts = JSON.parse(localStorage.getItem("appointments") || "[]").map(a => ({ ...a, _source: "doctor" }));
      const surgeryBookings = JSON.parse(localStorage.getItem("careon_bookings") || "[]").map(b => ({ ...b, _source: "surgery" }));
      const all = [...surgeryBookings, ...doctorAppts];
      const unique = all.filter((item, i, arr) => arr.findIndex(x => getKey(x) === getKey(item)) === i);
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
      <div className="page page-gray appointments-page">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <div className="top-actions">
          <button type="button" className="home-btn-light" onClick={() => navigate("/")}>
            <span>←</span> Home
          </button>
          <button type="button" className="close-btn" onClick={() => navigate(-1)}>
            <span>✕</span>
          </button>
        </div>
        <div id="main-content" className="empty-box">
          <h2>No Appointments Yet</h2>
          <p>You have not booked any appointments.</p>
          <button type="button" className="find-btn" onClick={() => navigate("/in-person")}>Find Doctors</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-gray appointments-page">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="top-actions">
        <button type="button" className="home-btn-light" onClick={() => navigate("/")}>
          <span>←</span> Home
        </button>
        <button type="button" className="close-btn" onClick={() => navigate(-1)}>
          <span>✕</span>
        </button>
      </div>

      <main id="main-content" tabIndex={-1}>
        <h1 className="sr-only">My Appointments - {appointments.length} appointments</h1>
        <h2 className="appointments-title">My Appointments ({appointments.length})</h2>
        {appointments.map((a) => (
          <article key={getKey(a)} className="appointment-card">
            {a._source === "surgery" ? (
              <>
                <h3 className="appointment-name">{a.surgery} - {a.city}</h3>
                <p>Patient: {a.name} • {a.phone}</p>
                <p><time dateTime="2026-12-21T01:46">{a.date} • {a.time}</time></p>
                <p className="appointment-status"><span>✅ </span>{a.status || "Pending - Expert will call in 15 mins"}</p>
                <div className="card-actions">
                  <button type="button" className="view-btn" onClick={() => navigate("/surgeries")}>View Surgery</button>
                  <button type="button" className="cancel-btn" onClick={() => handleCancel(a.id)}>Cancel</button>
                  <button type="button" className="share-appt-btn" onClick={() => handleShareAppointment(a)}><span>↗ </span>Share Details</button>
                </div>
              </>
            ) : (
              <>
                <h3 className="appointment-name">{a.doctorName}</h3>
                <p>{a.spec} • {a.type} • {a.date} • {a.time}</p>
                <p>{a.clinic} • {a.area} • ₹{a.fees}</p>
                <div className="card-actions">
                  <button type="button" className="view-btn" onClick={() => navigate(`/doctor/${a.doctorId}`)}>View Doctor</button>
                  <button type="button" className="cancel-btn" onClick={() => handleCancel(a.id)}>Cancel</button>
                  <button type="button" className="share-appt-btn" onClick={() => handleShareAppointment(a)}><span>↗ </span>Share Details</button>
                </div>
              </>
            )}
          </article>
        ))}
      </main>
    </div>
  );
}