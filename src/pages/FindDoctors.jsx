import { Link } from "react-router-dom";
import { useState } from "react";

const specialities = [
  { name: "General physician", emoji: "🩺" },
  { name: "Skin & Hair", emoji: "✨" },
  { name: "Women's Health", emoji: "👩" },
  { name: "Dental care", emoji: "🦷" },
  { name: "Child Specialist", emoji: "👶" },
  { name: "Ear,Nose, Throat", emoji: "👂" },
  { name: "Mental Wellness", emoji: "🧠" },
  { name: "Bone & Joints", emoji: "🦴" },
];

const surgeries = [
  { name: "Varicose Vein", emoji: "🦵" },
  { name: "Kidney Stone", emoji: "🫘" },
  { name: "Gall stones", emoji: "🟢" },
  { name: "Circumcision", emoji: "👶" },
];

const symptoms = [
  { name: "Headache", emoji: "🤕" },
  { name: "Stomach Pain", emoji: "🤢" },
  { name: "Sinusitis", emoji: "🤧" },
  { name: "Vertigo", emoji: "😵" },
  { name: "Cold & Cough", emoji: "🤒" },
  { name: "Viral Flu", emoji: "🦠" },
  { name: "Fever", emoji: "🌡️" },
  { name: "Constipation", emoji: "😖" },
];

const doctors = [
  { id: 1, name: "Dr. Priya Nair", spec: "General Physician", rating: "4.9", exp: "10 yrs", fee: 500 },
  { id: 2, name: "Dr. Arjun Menon", spec: "Orthopedic", rating: "4.8", exp: "12 yrs", fee: 700 },
  { id: 3, name: "Dr. Sara Thomas", spec: "Pediatrician", rating: "4.9", exp: "8 yrs", fee: 650 },
  { id: 4, name: "Dr. Rahul Sharma", spec: "Dermatologist", rating: "4.7", exp: "9 yrs", fee: 750 },
];

function FindDoctors() {
  const [search, setSearch] = useState("");
  const filtered = doctors.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.spec.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{ paddingBottom: "80px", background: "white" }}>
      {/* PURPLE HEADER - Like Figma */}
      <div style={{ background: "#5B3FA8", color: "white", padding: "20px", borderBottomLeftRadius: "20px", borderBottomRightRadius: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>← Find Doctors</span>
          <span>Bangalore ⌄</span>
        </div>
        <div style={{ background: "white", color: "#333", padding: "8px", borderRadius: "20px", marginTop: "15px", textAlign: "center", fontSize: "13px" }}>
          ⭐ Learn how to book an appointment →
        </div>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search Symptoms / Specialities" style={{ width: "100%", padding: "12px", borderRadius: "12px", border: "none", marginTop: "12px", boxSizing: "border-box" }} />
      </div>

      {/* SPECIALITIES */}
      <div style={{ padding: "15px" }}>
        <b>Most searched specialities</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "10px", marginTop: "10px", textAlign: "center" }}>
          {specialities.map((s, i) => (
            <Link key={i} to="/doctor/1" style={{ textDecoration: "none", color: "black" }}>
              <div style={{ background: "#F3EEFF", width: "60px", height: "60px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", margin: "0 auto" }}>{s.emoji}</div>
              <p style={{ fontSize: "11px", margin: "5px 0" }}>{s.name}</p>
            </Link>
          ))}
        </div>
        <div style={{ border: "1px solid #5B3FA8", textAlign: "center", padding: "8px", borderRadius: "8px", color: "#5B3FA8", marginTop: "5px" }}>View All Specialities</div>

        <b style={{ display: "block", marginTop: "20px" }}>Conditions that can be treated through surgeries</b>
        <p style={{ fontSize: "12px", color: "gray" }}>Find top surgeons near you for your surgical procedure</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "10px", textAlign: "center" }}>
          {surgeries.map((s, i) => (
            <Link key={i} to="/consult" style={{ textDecoration: "none", color: "black" }}>
              <div style={{ background: "#FFF0E0", width: "60px", height: "60px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", margin: "0 auto" }}>{s.emoji}</div>
              <p style={{ fontSize: "11px" }}>{s.name}</p>
            </Link>
          ))}
        </div>

        <b style={{ display: "block", marginTop: "20px" }}>Most common symptoms</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "10px", marginTop: "10px", textAlign: "center" }}>
          {symptoms.map((s, i) => (
            <Link key={i} to="/careai" style={{ textDecoration: "none", color: "black" }}>
              <div style={{ background: "#E8F4F8", width: "60px", height: "60px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", margin: "0 auto" }}>{s.emoji}</div>
              <p style={{ fontSize: "11px" }}>{s.name}</p>
            </Link>
          ))}
        </div>

        <b style={{ display: "block", marginTop: "20px" }}>Top Doctors</b>
        {filtered.map((d) => (
          <div key={d.id} style={{ border: "1px solid #eee", padding: "12px", borderRadius: "12px", margin: "8px 0" }}>
            <b>{d.name}</b> - {d.spec}<br />
            ⭐ {d.rating} | {d.exp} exp | ₹{d.fee}<br />
            <Link to={`/doctor/${d.id}`} style={{ color: "#5B3FA8", fontWeight: "bold" }}>Book Now →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
export default FindDoctors;