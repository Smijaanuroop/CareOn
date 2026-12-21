// src/pages/ConsultDoctor.jsx - Video Consult Page - Same data as FindDoctors.jsx
import { useNavigate, useOutletContext } from "react-router-dom";
import PromoCarousel from "../components/PromoCarousel";
import IconGrid from "../components/IconGrid";
import "./ConsultDoctor.css";
import "./FindDoctors.css"; // Reuse FindDoctors styles - NO new CSS

// Same images as FindDoctors.jsx - NO new images
import generalPhysicianImg from "../assets/general-physician.jpg";
import dermatologyImg from "../assets/dermatology.jpg";
import gynaecologyImg from "../assets/gynaecology.jpg";
import orthopedicsImg from "../assets/orthopedics.jpg";
import pediatricsImg from "../assets/Pediatrics.jpg";
import entImg from "../assets/ear-nose-throat.jpg";
import mentalWellnessImg from "../assets/mental-wellness.jpg";
import dentalImg from "../assets/dental.jpg";
import gastroenterologyImg from "../assets/gastroenterology.jpg";
import neurologyImg from "../assets/neurology.jpg";
import cardiologyImg from "../assets/cardiology.jpg";
import ophthalmologyImg from "../assets/ophthalmology.jpg";
import physiotherapyImg from "../assets/physiotherapy.jpg";
import diabetesImg from "../assets/diabetes.jpg";
import kidneySpecialtyImg from "../assets/kidney.jpg";
import generalSurgeryImg from "../assets/general-surgery.jpg";
import dizzinessImg from "../assets/dizziness.jpg";
import feverImg from "../assets/fever.jpg";
import headacheImg from "../assets/head-ache.jpg";
import coldCoughImg from "../assets/cold-cough.jpg";
import constipationImg from "../assets/constipation.jpg";
import chronicPainImg from "../assets/chronic-pain.jpg";
import stomachPainImg from "../assets/stomach-pain.jpg";
import vertigoImg from "../assets/vertigo.jpg";
import viralFluImg from "../assets/viral-flu.jpg";

const videoSlides = [
  { className: "vc-blue", title: "Take a step towards better health.", sub: "SAVE 10%* on Instant Consults!", code: "HEALTH10", button: "Consult Now" },
  { className: "vc-teal", title: "Free follow-up for 7 days", sub: "With every consultation. No extra charge.", button: "Know More" },
  { className: "vc-dark", pill: "✦ CareOn", title: "How video consultation works?", sub: "Select a speciality • Complete payment • Start your consultation", button: "Learn More" },
];

// COPY EXACT from FindDoctors.jsx - Most searched specialties - 8
const specialties = [
  { name: "General Physician", img: generalPhysicianImg },
  { name: "Skin & Hair", img: dermatologyImg },
  { name: "Women's Health", img: gynaecologyImg },
  { name: "Dental Care", img: dentalImg },
  { name: "Orthopedics", img: orthopedicsImg },
  { name: "ENT", img: entImg },
  { name: "Gastroenterologist", img: gastroenterologyImg },
  { name: "Psychiatry", img: mentalWellnessImg },
];

// COPY EXACT from FindDoctors.jsx - Most common symptoms - 9
const symptoms = [
  { name: "Dizziness", img: dizzinessImg },
  { name: "Fever", img: feverImg },
  { name: "Headache", img: headacheImg },
  { name: "Cold & Cough", img: coldCoughImg },
  { name: "Constipation", img: constipationImg },
  { name: "Chronic Pain", img: chronicPainImg },
  { name: "Stomach Pain", img: stomachPainImg },
  { name: "Vertigo", img: vertigoImg },
  { name: "Viral Flu", img: viralFluImg },
];

// COPY EXACT from FindDoctors.jsx - All specialties - 16
const allSpecialties = [
  { name: "General Physician", img: generalPhysicianImg },
  { name: "Skin & Hair", img: dermatologyImg },
  { name: "Women's Health", img: gynaecologyImg },
  { name: "Dental Care", img: dentalImg },
  { name: "Child Care", img: pediatricsImg },
  { name: "ENT", img: entImg },
  { name: "Gastroenterology", img: gastroenterologyImg },
  { name: "Orthopedics", img: orthopedicsImg },
  { name: "Psychiatry", img: mentalWellnessImg },
  { name: "Neurology", img: neurologyImg },
  { name: "Cardiology", img: cardiologyImg },
  { name: "Ophthalmology", img: ophthalmologyImg },
  { name: "Physiotherapy", img: physiotherapyImg },
  { name: "Diabetes", img: diabetesImg },
  { name: "Kidney Issues", img: kidneySpecialtyImg },
  { name: "General Surgery", img: generalSurgeryImg },
];

export default function ConsultDoctor() {
  const { location } = useOutletContext() || {};
  const navigate = useNavigate();

  const goToVideoSummary = (spec) => {
    navigate(`/video-summary?spec=${encodeURIComponent(spec)}&from=video`);
  };

  const scrollToAllSpec = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById("all-spec")?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="find-doctors consult-doctor">
      <div className="fd-topbar">
        <button type="button" className="fd-back" onClick={() => navigate("/")}>←</button>
        <span className="fd-top-title">Consult a doctor</span>
        <button type="button" className="fd-location" onClick={() => navigate("/help")}>HELP</button>
      </div>

      <PromoCarousel slides={videoSlides} />

      <div className="fd-search vc-search">
        <span>🔍</span>
        <input placeholder="Search Health Problem / Symptoms" readOnly />
      </div>
      <p className="vc-search-hint">Search symptoms Eg: Cold, cough, fever</p>

      {/* 1. MOST SEARCHED - Same as FindDoctors */}
      <IconGrid title="MOST SEARCHED SPECIALITIES" items={specialties} onSelect={goToVideoSummary} />

      {/* SAME as FindDoctors Line 158 - Goes DOWN, not to VideoSummary */}
      <button type="button" className="view-all" onClick={scrollToAllSpec}>View All Specialties ↓</button>

      {/* 2. MOST COMMON SYMPTOMS - Same as FindDoctors - 9 now, not 4 */}
      <IconGrid title="MOST COMMON SYMPTOMS" items={symptoms} onSelect={goToVideoSummary} />

      {/* 3. WHAT PATIENTS SAY - Same as FindDoctors */}
      <div className="fd-patients-say">
        <h3>What patients say</h3>
        <div className="fd-review-card">
          <b>⭐ 4.8 - Excellent</b>
          <p>"Consulted Dr. Sharma for skin issue. Very patient and explained everything clearly. Highly recommended."</p>
          <span>- Patient from {location || "Bangalore"}</span>
        </div>
      </div>

      {/* 4. ALL SPECIALITIES - Same as FindDoctors - 16 */}
      <div id="all-spec">
        <IconGrid title="ALL SPECIALITIES" items={allSpecialties} onSelect={goToVideoSummary} />
      </div>

      {/* NO Surgeries - Removed as you said */}
      {/* NO Categories 6 Big Cards - Removed as you said */}
    </div>
  );
}