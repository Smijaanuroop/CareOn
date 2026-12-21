import React from "react";
import { useNavigate } from "react-router-dom";
import SurgeryForm from "../components/SurgeryForm";
import StickyCallBar from "../components/StickyCallBar";
import EmptyState from "../components/EmptyState";

const treatments = ["Piles", "Hernia", "Appendicitis", "Gallstones", "Kidney Stone", "Varicose Vein", "Circumcision", "Cataract"];

export default function Surgeries() {
  const navigate = useNavigate();
  return (
    <div className="page page-nopad">
      <div className="top-actions" style={{ padding: "16px 16px 0" }}>
        <button type="button" className="close-btn" onClick={() => navigate(-1)}>←</button>
        <h2 style={{ margin: 0, fontSize: 18 }}>CareOn Surgeries</h2>
        <span style={{ width: 44 }}></span>
      </div>

      <div style={{ padding: 16 }}>
        <h1 className="page-title">India's Growing Surgery Network. Trusted. Guided. Safe</h1>
        <p className="text-muted" style={{ margin: 0, fontSize: 13 }}>1 Crore+ Patients | 10,000+ Surgeons | 1,000+ Assured Hospitals | 25+ Cities</p>
      </div>

      <div style={{ padding: "0 16px" }}>
        <SurgeryForm />
      </div>

      <div style={{ padding: 16, marginBottom: 20 }}>
        <h2 className="section-title">Treatments Offered - Popular</h2>
        {treatments.length === 0 ? (
          <EmptyState icon="🏥" title="No surgeries found" subtitle="Try Piles, Hernia or Gallstones." buttonText="View All Surgeries" onButtonClick={() => window.scrollTo(0, 0)} />
        ) : (
          <div className="treat-grid">
            {treatments.map(t => (
              <button key={t} type="button" className="treat-card" onClick={() => navigate(`/surgeries/${t.toLowerCase()}`)}>
                <span style={{ fontSize: 28 }}>🏥</span>
                <p>{t}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      <StickyCallBar />
    </div>
  );
}