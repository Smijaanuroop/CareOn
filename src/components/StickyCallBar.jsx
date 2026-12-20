import React from "react";

export default function StickyCallBar() {
  return (
    <div style={{ position: "sticky", bottom: 0, width: "100%", maxWidth: 430, margin: "0 auto", background: "#fff", borderTop: "1px solid #E2E8F0", borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, fontFamily: "Lato", zIndex: 50, boxSizing: "border-box", boxShadow: "0 -4px 16px rgba(0,0,0,0.08)" }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: "#0F172A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Got any surgery questions?</p>
        <p style={{ margin: 0, fontSize: 12, color: "#64748B" }}>We're here to help.</p>
      </div>
      <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
        <button style={{ background: "#22C55E", color: "#fff", border: "none", minHeight: 44, minWidth: 44, padding: "0 16px", borderRadius: 12, fontWeight: 700, fontSize: 13, whiteSpace: "nowrap", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>WhatsApp</button>
        <button style={{ background: "#202D81", color: "#fff", border: "none", minHeight: 44, minWidth: 44, padding: "0 18px", borderRadius: 12, fontWeight: 700, fontSize: 13, whiteSpace: "nowrap", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>Call</button>
      </div>
    </div>
  );
}