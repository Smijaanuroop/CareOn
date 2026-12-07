import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

function Appointments() {
  const location = useLocation();
  const selectedDoctor = location.state?.doctor;
  const [appointments, setAppointments] = useState([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("careon_appointments")) || [];
      setAppointments(saved);
    } catch (err) {
      console.log("Error loading appointments", err);
      setAppointments([]);
    }
  }, []);

  const bookNow = () => {
    if (!selectedDoctor && appointments.length === 0) {
      setError("Please select a doctor from Find Doctors page first");
      return;
    }
    if (!date || !time) {
      setError("Please select Date and Time");
      return;
    }
    try {
      const newAppt = { id: Date.now(), doctor: selectedDoctor?.name || "Dr. Priya Nair", date, time, status: "Confirmed" };
      const updated = [...appointments, newAppt];
      setAppointments(updated);
      localStorage.setItem("careon_appointments", JSON.stringify(updated));
      setError("");
      alert("Appointment Booked Successfully!");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div style={{ padding: "20px", paddingBottom: "80px" }}>
      <h2>My Appointments 📅</h2>
      {selectedDoctor && <div style={{ background: "#E8F4F8", padding: "15px", borderRadius: "12px" }}><b>Booking for:</b> {selectedDoctor.name} - {selectedDoctor.spec} - ₹{selectedDoctor.fee}</div>}
      
      <h3 style={{ marginTop: "20px" }}>Book Appointment</h3>
      <label>Date:</label><br/>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ width: "100%", padding: "10px", marginBottom: "10px" }} /><br/>
      <label>Time:</label><br/>
      <input type="time" value={time} onChange={(e) => setTime(e.target.value)} style={{ width: "100%", padding: "10px" }} /><br/>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button onClick={bookNow} style={{ background: "#0B4F6C", color: "white", border: "none", padding: "12px", width: "100%", borderRadius: "10px", marginTop: "10px", fontWeight: "bold" }}>Confirm Booking</button>

      <h3 style={{ marginTop: "25px" }}>Upcoming ({appointments.length})</h3>
      {appointments.length === 0 && <p>No appointments yet. Book one above!</p>}
      {appointments.map(a => (
        <div key={a.id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "12px", marginBottom: "10px" }}>
          <b>{a.doctor}</b><br/>📅 {a.date} | 🕐 {a.time}<br/>Status: <span style={{ color: "green", fontWeight: "bold" }}>{a.status}</span>
        </div>
      ))}
    </div>
  );
}
export default Appointments;