import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    const users = JSON.parse(localStorage.getItem("careon_users") || "[]");
    const found = users.find(u => u.phone === phone && u.password === password);
    if (!found) { toast.error("Wrong phone or password"); return; }
    localStorage.setItem("careon_currentUser", JSON.stringify(found));
    toast.success(`Welcome back ${found.name}!`);
    navigate("/account");
  };

  return (
    <div style={{ padding: 16, fontFamily: "Lato" }}>
      <h2 style={{ color: "#202D81" }}>Login</h2>
      <input value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Phone" inputMode="numeric" style={{ width: "100%", minHeight: 44, marginTop: 12, padding: "0 14px", borderRadius: 12, border: "1px solid #CBD5E1" }} />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" style={{ width: "100%", minHeight: 44, marginTop: 12, padding: "0 14px", borderRadius: 12, border: "1px solid #CBD5E1" }} />
      <button onClick={login} style={{ width: "100%", minHeight: 44, marginTop: 16, background: "#202D81", color: "#fff", border: "none", borderRadius: 12, fontWeight: 700 }}>Login</button>
      <button onClick={() => navigate("/register")} style={{ width: "100%", minHeight: 44, marginTop: 10, background: "#fff", color: "#202D81", border: "1px solid #202D81", borderRadius: 12, fontWeight: 700 }}>New user? Register</button>
      <p style={{ fontSize: 12, color: "#64748B", textAlign: "center", marginTop: 12 }}>Demo: Register Smija - 9447779675 - then Login with same</p>
    </div>
  );
}