import { useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

// Symptoms - 3D JPGs
import dizzinessImg from "../assets/dizziness.jpg";
import feverImg from "../assets/fever.jpg";
import headacheImg from "../assets/head-ache.jpg";
import coldCoughImg from "../assets/cold-cough.jpg";
import constipationImg from "../assets/constipation.jpg";
import chronicPainImg from "../assets/chronic-pain.jpg";
import stomachPainImg from "../assets/stomach-pain.jpg";
import vertigoImg from "../assets/vertigo.jpg";
import viralFluImg from "../assets/viral-flu.jpg";
import sinusitisImg from "../assets/sinusitis.jpg";
import gallStoneImg from "../assets/gall-stone.jpeg";
import kidneyStoneImg from "../assets/kidney-stone.jpg";

// Specialties - Old + 9 New
import dermatologyImg from "../assets/dermatology.jpg";
import generalPhysicianImg from "../assets/general-physician.jpg";
import gynaecologyImg from "../assets/gynaecology.jpg";
import orthopedicsImg from "../assets/orthopedics.jpg";
import pediatricsImg from "../assets/Pediatrics.jpg";
import entImg from "../assets/ear-nose-throat.jpg";
import mentalWellnessImg from "../assets/mental-wellness.jpg";
import overallCareImg from "../assets/overall-care.jpg";
import heroImg from "../assets/hero.png";
import pilesImg from "../assets/piles-hemorrhoids.jpg";
import herniaImg from "../assets/hernia.jpg";
import appendicitisImg from "../assets/appendicitis.jpg";
import fissureImg from "../assets/anal-fissure.jpg";
import varicoseImg from "../assets/varicose-vein.jpg";
import gallImg from "../assets/gall-stones.jpg";
import circumcisionImg from "../assets/circumcision.jpg";

// 9 New Speciality Images
import dentalImg from "../assets/dental.jpg";
import gastroenterologyImg from "../assets/gastroenterology.jpg";
import neurologyImg from "../assets/neurology.jpg";
import cardiologyImg from "../assets/cardiology.jpg";
import ophthalmologyImg from "../assets/ophthalmology.jpg";
import physiotherapyImg from "../assets/physiotherapy.jpg";
import diabetesImg from "../assets/diabetes.jpg";
import kidneySpecialtyImg from "../assets/kidney.jpg";
import generalSurgeryImg from "../assets/general-surgery.jpg";

// 6 New Categories - Rectangular 600x400
import catDermatologyImg from "../assets/cat-dermatology-rect.jpg";
import catGynaecologyImg from "../assets/cat-gynaecology-rect.jpg";
import catPediatricsImg from "../assets/cat-pediatrics-rect.jpg";
import catMentalImg from "../assets/cat-mental-wellness-rect.jpg";
import catChronicImg from "../assets/cat-chronic-rect.jpg";
import catBoneImg from "../assets/cat-bone-joint-rect.jpg";
import "./FindDoctors.css";

const surgeries = [
  { name: "Piles / Hemorrhoids", img: pilesImg },
  { name: "Hernia", img: herniaImg },
  { name: "Appendicitis", img: appendicitisImg },
  { name: "Anal Fissure", img: fissureImg },
  { name: "Varicose Vein", img: varicoseImg },
  { name: "Kidney Stone", img: kidneyStoneImg },
  { name: "Gall stones", img: gallImg },
  { name: "Circumcision", img: circumcisionImg },
];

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

// Categories - 6 Only, Rectangular + Desc + Sub-conditions
const categories = [
  { title: "Dermatology", img: catDermatologyImg, desc: "Find doctors for issues like acne, hairfall and other skin & hair concerns", spec: "Skin & Hair", subs: ["Acne", "Hair loss", "Eczema", "Skin Allergies", "Fungal Infection", "Dandruff"] },
  { title: "Gynaecology", img: catGynaecologyImg, desc: "Find doctors for women's gynaecological issues like PCOS, cysts", spec: "Women's Health", subs: ["PCOS", "Pregnancy", "Infertility", "Irregular Periods", "Menopause", "Ovarian Cysts"] },
  { title: "Pediatrics", img: catPediatricsImg, desc: "Find doctors for child health, fever, cold and growth issues", spec: "Child Care", subs: ["Fever", "Cold & Cough", "Growth Issues", "Vaccination", "Stomach Pain", "Allergies"] },
  { title: "Mental Wellness", img: catMentalImg, desc: "Find doctors for stress, anxiety, sleep and mental health", spec: "Psychiatry", subs: ["Anxiety", "Stress", "Sleep Issues", "Depression", "Panic Attacks", "Counselling"] },
  { title: "Chronic problems", img: catChronicImg, desc: "Find doctors who treat diabetes, asthma and other chronic problems", spec: "General Physician", subs: ["Diabetes", "Hypertension", "Thyroid", "Cholesterol", "Asthma", "Kidney Issues"] },
  { title: "Bone and joint", img: catBoneImg, desc: "Find doctors who treat fractures, body aches and other bone & joint issues", spec: "Orthopedics", subs: ["Knee Pain", "Back Pain", "Arthritis", "Fractures", "Spondylitis", "Muscle Pain"] },
];

// Most Searched - 8 Only, Fixed Images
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

// All Specialities - Clean 16, No Duplicates, With Images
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

function FindDoctors() {
  const { location } = useOutletContext();
  const navigate = useNavigate();
  const [selectedCat, setSelectedCat] = useState(null);

  const goToDoctors = (spec) => {
    navigate(`/find?spec=${encodeURIComponent(spec)}&from=in-person`);
  };

  const scrollToAllSpec = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById("all-spec")?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="find-doctors" onContextMenu={(e) => e.preventDefault()}>
      <div className="fd-topbar">
        <button type="button" className="fd-back" onClick={() => navigate("/")}>←</button>
        <span className="fd-top-title">Find Doctors</span>
        <button type="button" className="fd-location" onClick={() => navigate("/location", { state: { returnTo: window.location.pathname + window.location.search } })}>
         {location || "Bangalore"} ∨
        </button>
      </div>

      <div className="learn-banner">
        <span>🟡 Learn how to book an appointment</span>
        <span>›</span>
      </div>
      <div className="fd-search">
        <span>🔍</span>
        <input placeholder="Search Symptoms, Specialties" />
      </div>

      <h2>Most searched specialties</h2>
      <div className="specialty-grid">
        {specialties.map((s) => (
          <button type="button" key={s.name} className="specialty-card" onClick={() => goToDoctors(s.name)}>
            <img src={s.img} alt={s.name} className="spec-photo" />
            <p>{s.name}</p>
          </button>
        ))}
      </div>
      <button type="button" className="view-all" onClick={scrollToAllSpec}>View All Specialties ↓</button>

      <div className="surgery-section">
        <h2>Conditions that can be treated through surgeries</h2>
        <p>Find top surgeons near you for your surgical procedure</p>
        <div className="surgery-grid">
          {surgeries.map((item, i) => (
            <button type="button" className="surgery-card" key={i} onClick={() => goToDoctors(item.name)}>
              <img src={item.img} alt={item.name} />
              <p>{item.name}</p>
            </button>
          ))}
        </div>
      </div>

      <h2>Most common symptoms</h2>
      <div className="symptom-grid">
        {symptoms.map((s) => (
          <button type="button" key={s.name} className="symptom-card" onClick={() => goToDoctors(s.name)}>
            <img src={s.img} alt={s.name} className="symptom-photo" />
            <p>{s.name}</p>
          </button>
        ))}
      </div>

      <h2>Categories</h2>
      <div className="category-grid">
        {categories.map((c) => (
          <button type="button" key={c.title} className="category-card" onClick={() => setSelectedCat(c)}>
            <img src={c.img} alt={c.title} className="category-photo" />
            <b>{c.title}</b>
            <p>{c.desc}</p>
          </button>
        ))}
      </div>

      {selectedCat && (
        <div className="cat-popup-overlay" onClick={() => setSelectedCat(null)}>
          <div className="cat-popup" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="cat-close" onClick={() => setSelectedCat(null)}>✕</button>
            <h3>{selectedCat.title}</h3>
            <p>{selectedCat.desc}</p>
            <div className="cat-sub-list">
              {selectedCat.subs.map((sub) => (
                <button type="button" key={sub} onClick={() => goToDoctors(selectedCat.spec)}>{sub} ›</button>
              ))}
            </div>
          </div>
        </div>
      )}

      <h2>What patients say</h2>
      <div className="review-card">
        <b>⭐ 4.8 - Excellent</b>
        <p>"Consulted Dr. Sharma for skin issue. Very patient and explained everything clearly. Highly recommended."</p>
        <span>- Patient from {location}</span>
      </div>

      <h2 id="all-spec">All specialties</h2>
      <div className="all-spec-grid">
        {allSpecialties.map((s) => (
          <button type="button" key={s.name} className="all-spec-card" onClick={() => goToDoctors(s.name)}>
            <img src={s.img} alt={s.name} className="all-spec-photo" />
            <p>{s.name}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default FindDoctors;