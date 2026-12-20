import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const register = () => {
    if (!name.trim() || phone.length < 10 || password.length < 4) {
      toast.error("Enter name, 10-digit phone, 4+ digit password"); return;
    }
    const users = JSON.parse(localStorage.getItem("careon_users") || "[]");
    if (users.find(u => u.phone === phone)) { toast.error("Already registered, please Login"); navigate("/login"); return; }
    const newUser = { id: Date.now(), name: name.trim(), phone, password, city: "Bangalore" };
    users.push(newUser);
    localStorage.setItem("careon_users", JSON.stringify(users));
    localStorage.setItem("careon_currentUser", JSON.stringify(newUser));
    toast.success(`Welcome ${name}!`);
    navigate("/account");
  };

  return (
    <div style={{ padding: 16, fontFamily: "Lato" }}>
      <h2 style={{ color: "#202D81" }}>Create Account</h2>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" style={{ width: "100%", minHeight: 44, marginTop: 12, padding: "0 14px", borderRadius: 12, border: "1px solid #CBD5E1" }} />
      <input value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Phone" inputMode="numeric" style={{ width: "100%", minHeight: 44, marginTop: 12, padding: "0 14px", borderRadius: 12, border: "1px solid #CBD5E1" }} />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password - 4+ digits" style={{ width: "100%", minHeight: 44, marginTop: 12, padding: "0 14px", borderRadius: 12, border: "1px solid #CBD5E1" }} />
      <button onClick={register} style={{ width: "100%", minHeight: 44, marginTop: 16, background: "#202D81", color: "#fff", border: "none", borderRadius: 12, fontWeight: 700 }}>Register</button>
      <button onClick={() => navigate("/login")} style={{ width: "100%", minHeight: 44, marginTop: 10, background: "#fff", color: "#202D81", border: "1px solid #202D81", borderRadius: 12, fontWeight: 700 }}>Already have account? Login</button>
    </div>
  );
}