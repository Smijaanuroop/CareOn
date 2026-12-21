import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const login = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("careon_users") || "[]");
    const found = users.find(u => u.phone === phone && u.password === password);
    if (!found) { toast.error("Wrong phone or password"); return; }
    localStorage.setItem("careon_currentUser", JSON.stringify(found));
    toast.success(`Welcome back ${found.name}!`);
    navigate("/account");
  };

  return (
    <form className="page" onSubmit={login}>
      <h2 style={{ color: "#202D81", margin: 0 }}>Login</h2>

      <label className="form-label" htmlFor="login-phone">Phone</label>
      <input
        id="login-phone"
        className="form-input"
        value={phone}
        onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
        inputMode="numeric"
        autoComplete="tel"
      />

      <label className="form-label" htmlFor="login-password">Password</label>
      <input
        id="login-password"
        className="form-input"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        autoComplete="current-password"
      />

      <button type="submit" className="btn-primary">Login</button>
      <button type="button" className="btn-secondary" onClick={() => navigate("/register")}>New user? Register</button>
      <p className="text-muted" style={{ fontSize: 12, textAlign: "center", marginTop: 12 }}>Demo: Register Smija - 9447779675 - then Login with same</p>
    </form>
  );
}