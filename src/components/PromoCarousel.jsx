// src/components/PromoCarousel.jsx - DRY: Used in Home + ConsultDoctor
// Colors come from Home.css on Home page, and from PromoCarousel.css on ConsultDoctor page
// So DO NOT delete promo styles from Home.css
import { useState, useRef, useEffect } from "react";
import "./PromoCarousel.css";

export default function PromoCarousel({ slides }) {
  const [activeDot, setActiveDot] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const el = sliderRef.current;
      if (!el) return;
      if (el.dataset.down === "1") return;
      const w = el.clientWidth;
      const next = (activeDot + 1) % slides.length;
      setActiveDot(next);
      el.scrollTo({ left: next * w, behavior: "smooth" });
    }, 3000);
    return () => clearInterval(timer);
  }, [activeDot, slides.length]);

  const startDrag = (x) => {
    const el = sliderRef.current;
    if (!el) return;
    el.dataset.down = "1";
    el.dataset.startX = x;
    el.dataset.scrollLeft = el.scrollLeft;
  };

  const moveDrag = (x) => {
    const el = sliderRef.current;
    if (!el) return;
    if (el.dataset.down !== "1") return;
    el.scrollLeft = Number(el.dataset.scrollLeft) - (x - Number(el.dataset.startX));
  };

  const endDrag = () => {
    const el = sliderRef.current;
    if (el) el.dataset.down = "0";
  };

  return (
    <>
      <div className="promo-slider" ref={sliderRef}
        style={{ scrollSnapType: "x mandatory" }}
        onMouseDown={(e) => startDrag(e.pageX)}
        onMouseMove={(e) => moveDrag(e.pageX)}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
        onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
        onTouchEnd={endDrag}
        onScroll={(e) => {
          const el = e.currentTarget;
          const index = Math.round(el.scrollLeft / el.clientWidth);
          if (index !== activeDot) setActiveDot(index);
        }}>
        {slides.map((s, i) => (
          <div
            key={i}
            className={`promo-card ${s.className || ""}`}
            style={{ scrollSnapAlign: "center", flex: "0 0 100%", cursor: s.onClick ? "pointer" : "default" }}
            onClick={s.onClick}
          >
            <div>
              {s.pill && <span className="careon-pill">{s.pill}</span>}
              <h3 style={{ whiteSpace: "pre-line" }}>{s.title}</h3>
              {s.sub && <p style={{ whiteSpace: "pre-line" }}>{s.sub}</p>}
              {s.code && <div className="vc-code">Code: <b>{s.code}</b></div>}
              {s.button && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (s.onClick) s.onClick();
                    if (s.buttonOnClick) s.buttonOnClick();
                  }}
                >
                  {s.button}
                </button>
              )}
              {s.small && <small>{s.small}</small>}
            </div>
            {s.img && <img src={s.img} alt="" />}
            {s.emoji && <span className="promo-star">{s.emoji}</span>}
          </div>
        ))}
      </div>
      <div className="promo-dots">
        {slides.map((_, i) => (
          <span key={i} className={activeDot === i ? "dot active" : "dot"}
            onClick={() => {
              setActiveDot(i);
              sliderRef.current?.scrollTo({ left: i * sliderRef.current.clientWidth, behavior: "smooth" });
            }}
          ></span>
        ))}
      </div>
    </>
  );
}