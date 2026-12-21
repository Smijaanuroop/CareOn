// src/components/IconGrid.jsx - DRY: Used in FindDoctors + ConsultDoctor
import "./IconGrid.css";
export default function IconGrid({ title, items, onSelect }) {
  return (
    <>
      {title && <h2 className="fd-h2">{title}</h2>}
      <div className="specialty-grid">
        {items.map((s) => (
          <button key={s.name} type="button" className="specialty-card" onClick={() => onSelect && onSelect(s.name)}>
            <img src={s.img} alt={s.name} className="spec-photo" />
            <span>{s.name}</span>
          </button>
        ))}
      </div>
    </>
  );
}