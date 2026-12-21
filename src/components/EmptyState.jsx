import React from "react";

export default function EmptyState({ icon = "🩺", title, subtitle, buttonText, onButtonClick }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-sub">{subtitle}</p>
      {buttonText && (
        <button type="button" className="btn-primary" style={{ maxWidth: 280, margin: "16px auto 0" }} onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
}