import React from "react";

export default function EmptyState({ icon = "🩺", title, subtitle, buttonText, onButtonClick }) {
  return (
    <div style={{ textAlign: "center", padding: "32px 20px", background: "#F8FAFC", borderRadius: 16, margin: "16px" }}>
      <div style={{ fontSize: 48 }}>{icon}</div>
      <h3 style={{ margin: "12px 0 6px", color: "#202D81", fontFamily: "Lato", fontWeight: 700 }}>{title}</h3>
      <p style={{ margin: 0, color: "#64748B", fontSize: 14, fontFamily: "Lato" }}>{subtitle}</p>
      {buttonText && (
        <button onClick={onButtonClick} style={{ marginTop: 16, background: "#202D81", color: "#fff", border: "none", padding: "12px 24px", borderRadius: 12, fontWeight: 700, cursor: "pointer" }}>
          {buttonText}
        </button>
      )}
    </div>
  );
}