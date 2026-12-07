import { useNavigate } from "react-router-dom";

const surgeries = [
  { name: "Knee Replacement", price: "₹1,50,000", desc: "Best orthopedic surgeons, 3 days hospital" },
  { name: "Cataract Surgery", price: "₹45,000", desc: "Painless 20 min laser surgery" },
  { name: "Gallbladder Surgery", price: "₹85,000", desc: "Laparoscopic, 1 day hospital" },
  { name: "Hernia Surgery", price: "₹70,000", desc: "Expert surgeons, quick recovery" },
];

function Consult() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "20px", paddingBottom: "80px" }}>
      <button onClick={() => navigate(-1)}>← Back</button>
      <h2>Consult - Surgery Care 🏥</h2>
      <p>Need surgery? We help with doctor, hospital & insurance.</p>
      {surgeries.map((s, i) => (
        <div key={i} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "12px", margin: "10px 0" }}>
          <h3>{s.name}</h3>
          <p>{s.desc}</p>
          <p><b>{s.price}</b> - EMI Available</p>
          <button onClick={() => navigate("/careai")} style={{ background: "#0B4F6C", color: "white", padding: "8px 15px", border: "none", borderRadius: "8px" }}>
            Ask CareAI / Book Consult
          </button>
        </div>
      ))}
    </div>
  );
}
export default Consult;