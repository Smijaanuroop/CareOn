import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PERSONAL_FIELDS = [
  { key: "phone", label: "Contact Number" },
  { key: "email", label: "Email Id" },
  { key: "gender", label: "Gender" },
  { key: "dob", label: "Date of Birth" },
  { key: "bloodGroup", label: "Blood Group" },
  { key: "marital", label: "Marital Status" },
  { key: "height", label: "Height" },
  { key: "weight", label: "Weight" },
  { key: "emergency", label: "Emergency Contact" },
  { key: "location", label: "Location" },
];
const MEDICAL_FIELDS = [
  { key: "allergies", label: "Allergies" },
  { key: "conditions", label: "Medical Conditions" },
  { key: "medications", label: "Current Medications" },
  { key: "surgeries", label: "Past Surgeries" },
  { key: "doctor", label: "Family Doctor" },
];
const LIFESTYLE_FIELDS = [
  { key: "smoking", label: "Smoking" },
  { key: "alcohol", label: "Alcohol" },
  { key: "exercise", label: "Exercise" },
  { key: "diet", label: "Diet" },
  { key: "sleep", label: "Sleep Hours" },
];
const TABS = [
  { id: "personal", label: "Personal", fields: PERSONAL_FIELDS },
  { id: "medical", label: "Medical", fields: MEDICAL_FIELDS },
  { id: "lifestyle", label: "Lifestyle", fields: LIFESTYLE_FIELDS },
];
const PLACEHOLDERS = {
  email: "Add email", gender: "Add gender", dob: "yyyy mm dd",
  bloodGroup: "add blood group", marital: "add marital status",
  height: "add height", weight: "add weight",
  emergency: "add emergency details", location: "add details",
  allergies: "add allergies", conditions: "add conditions",
  medications: "add medications", surgeries: "add surgeries",
  doctor: "add doctor", smoking: "add smoking habit",
  alcohol: "add alcohol habit", exercise: "add exercise",
  diet: "add diet", sleep: "add sleep hours",
};

// Only inline style here - so index.css stays untouched
const rowStyle = {
  display: "flex", justifyContent: "space-between", alignItems: "center",
  gap: "12px", padding: "14px 0", borderBottom: "1px solid #E2E8F0", cursor: "pointer",
};
const labelStyle = { display: "block", fontSize: "12px", color: "#595959" };
const valueStyle = { fontSize: "15px", fontWeight: 700, color: "#101120" };

export default function EditPerson() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("personal");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(() => {
    try { return JSON.parse(localStorage.getItem("editPerson")) || { name: "Smija", phone: "+91-9447779675" }; }
    catch { return { name: "Smija", phone: "+91-9447779675" }; }
  });

  const activeTab = TABS.find((t) => t.id === tab);
  const allKeys = [...PERSONAL_FIELDS, ...MEDICAL_FIELDS, ...LIFESTYLE_FIELDS].map((f) => f.key);
  const filled = allKeys.filter((k) => form[k]?.toString().trim()).length;
  const percent = Math.round((filled / allKeys.length) * 100);

  const save = (next) => {
    setForm(next);
    localStorage.setItem("editPerson", JSON.stringify(next));
  };

  return (
    <div className="page page-nopad" style={{ padding: "0 16px" }}>
      <div className="page-topbar">
        <button type="button" className="home-btn close-btn"  onClick={() => navigate(-1)}>←</button>
        <h1 className="page-topbar-title">{form.name || "Smija"}</h1>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.id} type="button" className={`tab ${tab === t.id ? "active" : ""}`}
            onClick={() => { setTab(t.id); setEditing(null); }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "0 16px" }}>
        {tab === "personal" && (
          <div style={rowStyle}>
            <div><span style={labelStyle}>Name</span><b style={valueStyle}>{form.name || "Smija"}</b></div>
            <button type="button" className="home-btn" onClick={() => setEditing("photo")}>add photo</button>
          </div>
        )}

        {activeTab.fields.map((f) => (
          <div key={f.key} style={rowStyle} onClick={() => setEditing(f.key)}>
            <div style={{ flex: 1 }}>
              <span style={labelStyle}>{f.label}</span>
              {editing === f.key ? (
                <input autoFocus className="form-input" value={form[f.key] || ""}
                  placeholder={PLACEHOLDERS[f.key] || ""}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => save({ ...form, [f.key]: e.target.value })}
                  onBlur={() => setEditing(null)}
                  onKeyDown={(e) => { if (e.key === "Enter") setEditing(null); }} />
              ) : (
                <span className={form[f.key] ? "" : "text-muted"} style={form[f.key] ? valueStyle : { fontSize: "14px" }}>
                  {form[f.key] || PLACEHOLDERS[f.key] || `add ${f.label.toLowerCase()}`}
                </span>
              )}
            </div>
            <span className="text-muted" style={{ fontSize: "20px" }}>›</span>
          </div>
        ))}
      </div>

      <div style={{ position: "sticky", bottom: 0, background: "#fff", padding: "40px 0", marginTop: "20px" }}>
        <button type="button" className="btn-primary" style={{ marginTop: 0 , height: "48px", fontSize:"16px" }} onClick={() => navigate(-1)}>
          Save profile - {percent}% completed
        </button>
      </div>
    </div>
  );
}