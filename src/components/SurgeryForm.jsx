import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "./SurgeryForm.css";

const surgeries = ["Piles", "Hernia", "Appendicitis", "Gallstones", "Kidney Stone", "Varicose Vein", "Circumcision", "Cataract", "Lasik", "Knee Replacement"];
const cities = ["Bangalore", "Delhi NCR", "Mumbai", "Hyderabad", "Pune", "Chennai", "Ahmedabad", "Kochi"];

export default function SurgeryForm() {
  const navigate = useNavigate();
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

    const old = JSON.parse(localStorage.getItem("careon_bookings") || "[]");
    const alreadyBooked = old.find(b =>
      b.surgery === surgery &&
      b.city === city &&
      b.name.trim().toLowerCase() === cleanName &&
      b.phone.replace(/\D/g, "") === cleanPhone
    );

    if (alreadyBooked) {
      toast.error(`Already booked: ${surgery} in ${city} for ${name} on ${alreadyBooked.date}. Check My Appointments.`);
      setTimeout(() => navigate("/appointments"), 1500);
      return;
    }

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
    setTimeout(() => navigate("/appointments"), 1500);
  };

  return (
    <div className="surgery-form">
      <h3 className="surgery-form-title">Book your consultation today</h3>
      <p className="surgery-form-sub">Get a Call Back Within 15 Minutes</p>

      <label htmlFor="surgery-select" className="form-label">Surgery</label>
      <select id="surgery-select" value={surgery} onChange={(e) => { setSurgery(e.target.value); setError(""); }} className="form-input">
        <option value="">Select Surgery</option>
        {surgeries.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      {error && <p role="alert" className="form-error">{error}</p>}

      <div className="surgery-form-group">
        <label className="form-label">City</label>
        <button type="button" aria-expanded={showCity} aria-haspopup="listbox" onClick={() => setShowCity(!showCity)} className="form-input city-btn">{city} <span>▾</span></button>
        {showCity && (
          <div role="listbox" className="city-list">
            {cities.map(c => (
              <button key={c} type="button" role="option" aria-selected={c === city} onClick={() => { setCity(c); setShowCity(false); }} className={`city-option ${c === city ? "city-option-selected" : ""}`}>{c} {c === city ? "✓" : ""}</button>
            ))}
          </div>
        )}
      </div>

      <div className="surgery-form-group">
        <label htmlFor="patient-name" className="form-label">Patient Name</label>
        <input id="patient-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" autoComplete="name" className="form-input" />
      </div>

      <div className="surgery-form-group">
        <label htmlFor="phone" className="form-label">Phone</label>
        <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter phone" inputMode="numeric" autoComplete="tel" className="form-input" />
      </div>

      <button type="button" onClick={submit} className="btn-primary" style={{ marginTop: 20 }}>Book Appointment</button>
      <p className="form-note">By submitting the form, you agree to CareOn's T&C</p>

      <button type="button" onClick={() => navigate("/appointments")} className="btn-outline" style={{ marginTop: 10 }}>View My Appointments</button>
    </div>
  );
}
