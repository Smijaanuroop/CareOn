import React from "react";
import { useNavigate } from "react-router-dom";
import "./FindDoctors.css";
import SurgeryForm from "../components/SurgeryForm";
import StickyCallBar from "../components/StickyCallBar";
import EmptyState from "../components/EmptyState";

const treatments = ["Piles", "Hernia", "Appendicitis", "Gallstones", "Kidney Stone", "Varicose Vein", "Circumcision", "Cataract"];

export default function Surgeries() {
  const navigate = useNavigate();
  return (
    <div style={{ fontFamily: "Lato", maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: "#fff" }}>
      <div className="fd-topbar" style={{ margin: 0 }}>
        <button className="fd-back" onClick={() => navigate(-1)}>←</button>
        <h2 className="fd-top-title">CareOn Surgeries</h2>
      </div>

      <div style={{ padding: 16 }}>
        <h1 style={{ color: "#202D81", margin: "0 0 6px", fontSize: 22 }}>India's Growing Surgery Network. Trusted. Guided. Safe</h1>
        <p style={{ color: "#475569", margin: 0, fontSize: 13 }}>1 Crore+ Patients | 10,000+ Surgeons | 1,000+ Assured Hospitals | 25+ Cities</p>
      </div>

      <div style={{ padding: "0 16px" }}>
        <SurgeryForm />
      </div>

      <div style={{ padding: 16, marginBottom: 20 }}>
        <h2 style={{ color: "#202D81", fontSize: 18 }}>Treatments Offered - Popular</h2>
        {treatments.length === 0 ? (
          <EmptyState icon="🏥" title="No surgeries found" subtitle="Try Piles, Hernia or Gallstones." buttonText="View All Surgeries" onButtonClick={() => window.scrollTo(0, 0)} />
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {treatments.map(t => (
              <div key={t} style={{ textAlign: "center", background: "#fff", border: "1px solid #E2E8F0", borderRadius: 16, padding: 12 }}>
                <div style={{ fontSize: 28 }}>🏥</div>
                <p style={{ fontSize: 11, margin: "8px 0 0", fontWeight: 600, lineHeight: 1.2, minHeight: 26 }}>{t}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <StickyCallBar />
    </div>
  );
}