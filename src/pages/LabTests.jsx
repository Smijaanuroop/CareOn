import { useNavigate } from "react-router-dom";

const tests = [
  { name: "Full Body Checkup - 78 Tests", price: 999, old: 1999 },
  { name: "Blood Sugar Test", price: 149, old: 299 },
  { name: "Thyroid Test", price: 399, old: 799 },
  { name: "Vitamin D Test", price: 899, old: 1499 },
];

function LabTests() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "20px", paddingBottom: "80px" }}>
      <button onClick={() => navigate(-1)}>← Back</button>
      <h2>Lab Tests 🧪</h2>
      <p>Home sample collection available!</p>
      {tests.map((t, i) => (
        <div key={i} style={{ border: "1px solid #ddd", padding: "12px", borderRadius: "10px", margin: "8px 0" }}>
          <h3>{t.name}</h3>
          <p>₹{t.price} <s>₹{t.old}</s> - 50% OFF</p>
          <button onClick={() => alert("Lab Test Booked! We will call you for sample collection.")} style={{ background: "#0B4F6C", color: "white", border: "none", padding: "8px 12px", borderRadius: "8px" }}>Book Test</button>
        </div>
      ))}
    </div>
  );
}
export default LabTests;
