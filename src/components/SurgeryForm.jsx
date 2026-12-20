import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"; // NEW - for programmatic navigation

const surgeries = ["Piles", "Hernia", "Appendicitis", "Gallstones", "Kidney Stone", "Varicose Vein", "Circumcision", "Cataract", "Lasik", "Knee Replacement"];
const cities = ["Bangalore", "Delhi NCR", "Mumbai", "Hyderabad", "Pune", "Chennai", "Ahmedabad", "Kochi"];

export default function SurgeryForm() {
  const navigate = useNavigate(); // NEW - programmatic navigation
  const [surgery, setSurgery] = useState("");
  const [city, setCity] = useState("Bangalore");
  const [showCity, setShowCity] = useState(false);
  const [name, setName] = useState("Smija");
  const [phone, setPhone] = useState("9447779675");
  const [error, setError] = useState("");

  const submit = () => {
    if (!surgery) { setError("Please pick a value"); toast.error("Please pick a surgery"); return; }
    if (!name.trim() || phone.replace(/\D/g, "").length < 10) { setError("Please enter valid name and phone"); toast.error("Please enter valid name and phone"); return; }
    setError("");

    const cleanPhone = phone.replace(/\D/g, "");
    const cleanName = name.trim().toLowerCase();

    // Check repeated booking
    const old = JSON.parse(localStorage.getItem("careon_bookings") || "[]");
    const alreadyBooked = old.find(b =>
      b.surgery === surgery &&
      b.city === city &&
      b.name.trim().toLowerCase() === cleanName &&
      b.phone.replace(/\D/g, "") === cleanPhone
    );

    if (alreadyBooked) {
      toast.error(`Already booked: ${surgery} in ${city} for ${name} on ${alreadyBooked.date}. Check My Appointments.`);
      setTimeout(() => navigate("/appointments"), 1500); // NEW - go to Appointments to see old booking
      return;
    }

    // Not repeated - Save new booking
    const newBooking = {
      id: Date.now(),
      surgery,
      city,
      name: name.trim(),
      phone: cleanPhone,
      date: new Date().toLocaleDateString("en-IN"),
      time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      status: "Pending - Expert will call in 15 mins"
    };

    old.unshift(newBooking);
    localStorage.setItem("careon_bookings", JSON.stringify(old));

    toast.success(`Booked for surgery: ${surgery} in ${city} for ${name} - Opening My Appointments...`);
    setTimeout(() => navigate("/appointments"), 1500); // NEW - programmatic navigation
  };

  const input = { width: "100%", minHeight: 44, padding: "0 14px", borderRadius: 12, border: "1px solid #CBD5E1", fontSize: 15, fontFamily: "Lato", boxSizing: "border-box", background: "#fff", display: "flex", alignItems: "center" };
  const label = { fontSize: 13, fontWeight: 700, color: "#334155", fontFamily: "Lato", marginBottom: 6, display: "block" };

  return (
    <div style={{ background: "#F0F9FF", border: "1px solid #7AAFC9", borderRadius: 24, padding: 20, fontFamily: "Lato" }}>
      <h3 style={{ margin: "0 0 4px", color: "#202D81" }}>Book your consultation today</h3>
      <p style={{ margin: "0 0 16px", color: "#475569", fontSize: 14 }}>Get a Call Back Within 15 Minutes</p>

      <label htmlFor="surgery-select" style={label}>Surgery</label>
      <select id="surgery-select" value={surgery} onChange={(e) => { setSurgery(e.target.value); setError(""); }} style={input}>
        <option value="">Select Surgery</option>
        {surgeries.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      {error && <p role="alert" style={{ color: "#DC2626", fontSize: 13, margin: "6px 0 0" }}>{error}</p>}

      <div style={{ marginTop: 14 }}><label style={label}>City</label>
        <button type="button" aria-expanded={showCity} aria-haspopup="listbox" onClick={() => setShowCity(!showCity)} style={{ ...input, width: "100%", justifyContent: "space-between", cursor: "pointer" }}>{city} <span>▾</span></button>
        {showCity && (
          <div role="listbox" style={{ background: "#fff", borderRadius: 12, marginTop: 6, maxHeight: 160, overflowY: "auto", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }}>
            {cities.map(c => (
              <button key={c} type="button" role="option" aria-selected={c === city} onClick={() => { setCity(c); setShowCity(false); }} style={{ display: "block", width: "100%", textAlign: "left", minHeight: 44, padding: "0 14px", border: "none", borderBottom: "1px solid #F1F5F9", background: c === city ? "#EFF6FF" : "#fff", cursor: "pointer", fontSize: 15, fontFamily: "Lato" }}>{c} {c === city ? "✓" : ""}</button>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: 14 }}><label htmlFor="patient-name" style={label}>Patient Name</label>
        <input id="patient-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" autoComplete="name" style={input} />
      </div>

      <div style={{ marginTop: 14 }}><label htmlFor="phone" style={label}>Phone</label>
        <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter phone" inputMode="numeric" autoComplete="tel" style={input} />
      </div>
      <button onClick={submit} style={{ minHeight: 44, minWidth: 44, width: "100%", marginTop: 20, background: "#202D81", color: "#fff", border: "none", padding: "0 15px", borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>Book Appointment</button>
      <p style={{ fontSize: 12, color: "#64748B", textAlign: "center", marginTop: 10 }}>By submitting the form, you agree to CareOn's T&C</p>

      {/* NEW - Manual option also, if user does not want to wait for auto navigation */}
      <button type="button" onClick={() => navigate("/appointments")} style={{ minHeight: 44, width: "100%", marginTop: 10, background: "#fff", color: "#202D81", border: "1px solid #202D81", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>View My Appointments</button>
    </div>
  );
}