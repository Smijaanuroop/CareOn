import React from "react";
import "./StickyCallBar.css";

export default function StickyCallBar({ phone = "9447779675" }) {
  return (
    <div className="sticky-call-bar">
      <div className="sticky-call-text">
        <p className="sticky-call-title">Got any surgery questions?</p>
        <p className="sticky-call-sub">We're here to help.</p>
      </div>
      <div className="sticky-call-actions">
        <a className="sticky-call-btn sticky-call-whatsapp" href={`https://wa.me/91${phone}`} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="sticky-call-btn sticky-call-call" href={`tel:+91${phone}`}>Call</a>
      </div>
    </div>
  );
}