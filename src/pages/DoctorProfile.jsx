import { useParams, useNavigate } from "react-router-dom";

const doctors = {
  1: { name: "Dr. Priya Nair", spec: "Cardiologist", exp: "12 Years", fee: 800, rating: 4.9, about: "Expert in heart care, BP, cholesterol. MBBS, MD Cardiology." },
  2: { name: "Dr. Arjun Menon", spec: "Orthopedic", exp: "10 Years", fee: 700, rating: 4.8, about: "Expert in bone, joint, knee pain. MBBS, MS Ortho." },
  3: { name: "Dr. Sara Thomas", spec: "Pediatrician", exp: "8 Years", fee: 650, rating: 4.9, about: "Expert in child care, vaccination. MBBS, MD Pediatrics." },
  4: { name: "Dr. Rahul Sharma", spec: "Dermatologist", exp: "9 Years", fee: 750, rating: 4.7, about: "Expert in skin, hair, acne. MBBS, MD Dermatology." }
};

function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doc = doctors[id] || doctors[1];
  return (
    <div style={{ padding: "20px", paddingBottom: "80px" }}>
      <button onClick={() => navigate(-1)}>← Back</button>
      <h2>{doc.name}</h2>
      <p>{doc.spec} | {doc.exp} Exp | ⭐ {doc.rating}</p>
      <p>Fee: ₹{doc.fee}</p>
      <p>{doc.about}</p>
      <button onClick={() => navigate("/appointments", { state: { doctor: doc } })} style={{ background: "#0B4F6C", color: "white", padding: "12px", width: "100%", border: "none", borderRadius: "10px" }}>Book Appointment</button>
    </div>
  );
}
export default DoctorProfile;