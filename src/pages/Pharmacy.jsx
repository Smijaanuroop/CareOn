import { useNavigate } from "react-router-dom";
import { useState } from "react";

const meds = [
  { name: "Paracetamol 650", price: 35 },
  { name: "Vitamin C + Zinc", price: 120 },
  { name: "Cough Syrup", price: 95 },
  { name: "ORS Powder", price: 25 },
];

function Pharmacy() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  return (
    <div style={{ padding: "20px", paddingBottom: "80px" }}>
      <button onClick={() => navigate(-1)}>← Back</button>
      <h2>Pharmacy 💊</h2>
      <p>Cart: {cart.length} items</p>
      {meds.map((m, i) => (
        <div key={i} style={{ border: "1px solid #ddd", padding: "12px", borderRadius: "10px", margin: "8px 0", display: "flex", justifyContent: "space-between" }}>
          <span>{m.name} - ₹{m.price}</span>
          <button onClick={() => setCart([...cart, m])} style={{ background: "#0B4F6C", color: "white", border: "none", padding: "6px 12px", borderRadius: "8px" }}>Add</button>
        </div>
      ))}
      {cart.length > 0 && <p style={{ color: "green" }}>✅ Added! Total: ₹{cart.reduce((a, b) => a + b.price, 0)}</p>}
    </div>
  );
}
export default Pharmacy;