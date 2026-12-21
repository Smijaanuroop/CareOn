import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const register = (e) => {
    e.preventDefault();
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
    <form className="page" onSubmit={register}>
      <h2 style={{ color: "#202D81", margin: 0 }}>Create Account</h2>

      <label className="form-label" htmlFor="register-name">Full Name</label>
      <input
        id="register-name"
        className="form-input"
        value={name}
        onChange={e => setName(e.target.value)}
        autoComplete="name"
      />

      <label className="form-label" htmlFor="register-phone">Phone</label>
      <input
        id="register-phone"
        className="form-input"
        value={phone}
        onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
        inputMode="numeric"
        autoComplete="tel"
      />

      <label className="form-label" htmlFor="register-password">Password - 4+ digits</label>
      <input
        id="register-password"
        className="form-input"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        autoComplete="new-password"
      />

      <button type="submit" className="btn-primary">Register</button>
      <button type="button" className="btn-secondary" onClick={() => navigate("/login")}>Already have account? Login</button>
    </form>
  );
}