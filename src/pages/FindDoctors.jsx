import { useOutletContext } from "react-router-dom";
import { useNavigate } from "react-router-dom";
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

// Categories - 3D JPGs
import acneImg from "../assets/acne.jpg";
import dermatologyImg from "../assets/dermatology.jpg";
import generalPhysicianImg from "../assets/general-physician.jpg";
import gynaecologyImg from "../assets/gynaecology.jpg";
import orthopedicsImg from "../assets/orthopedics.jpg";
import pediatricsImg from "../assets/Pediatrics.jpg";
import entImg from "../assets/ear-nose-throat.jpg";
import sexualHealthImg from "../assets/sexual-health.jpg";
import mentalWellnessImg from "../assets/mental-wellness.jpg";
import overallCareImg from "../assets/overall-care.jpg";
import viewAllImg from "../assets/view-all.jpg";
import heroImg from "../assets/hero.png";
import homeImg from "../assets/home.jpg";

// SVG Icon - Note Capital M
import mentalIcon from "../assets/Mental.svg";
import "./FindDoctors.css";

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

const categories = [
  { title: "Dermatology", img: dermatologyImg },
  { title: "Gynaecology", img: gynaecologyImg },
  { title: "Pediatrics", img: pediatricsImg },
  { title: "Mental Wellness", img: mentalWellnessImg },
  { title: "View All", img: viewAllImg },
];

const specialties = [
  { name: "General Physician", img: generalPhysicianImg },
  { name: "Skin & Hair", img: dermatologyImg },
  { name: "Women's Health", img: gynaecologyImg },
  { name: "Dental Care", img: overallCareImg },
  { name: "Orthopedics", img: orthopedicsImg },
  { name: "ENT", img: entImg },
  { name: "Gastroenterologist", img: stomachPainImg },
  { name: "Psychiatry", img: mentalWellnessImg },
];

const conditions = [
  { name: "Vertigo", img: vertigoImg },
  { name: "Kidney Stones", img: kidneyStoneImg },
  { name: "Gall Bladder", img: gallStoneImg },
  { name: "Chronic Pain", img: chronicPainImg },
];

const allSpecialties = ["Ear, Nose & Throat", "General Physician", "Skin & Hair", "Women's Health", "Dental Care", "Child Care", "ENT", "Gastroenterology", "Orthopedics", "Psychiatry", "Dermatology", "Neurology", "Cardiology", "Ophthalmology", "Urology", "Physiotherapy"];

function FindDoctors() {
  const { location } = useOutletContext();
  const navigate = useNavigate();

  const goToDoctors = (spec) => {
    navigate(`/find?spec=${encodeURIComponent(spec)}`);
  };

  return (
    <div className="find-doctors">
      <div className="fd-topbar">
        <button className="fd-back" onClick={() => navigate(-1)}>←</button>
        <span className="fd-top-title">Find Doctors</span>
        <button className="fd-location" onClick={() => navigate("/location")}>
          📍 {location || "Bangalore"} ⌄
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
          <div key={s.name} className="specialty-card" onClick={() => goToDoctors(s.name)}>
            <img src={s.img} alt={s.name} className="spec-photo" />
            <p>{s.name}</p>
          </div>
        ))}
      </div>
      <p className="view-all" onClick={() => document.getElementById("all-spec").scrollIntoView({ behavior: "smooth" })}>View All Specialties ↓</p>

      <h2>Conditions that can be treated through surgeries</h2>
      <p className="sub">Find doctors who treat dizziness & balance issues</p>
      <div className="condition-grid">
        {conditions.map((c) => (
          <div key={c.name} className="condition-card" onClick={() => goToDoctors(c.name)}>
            <img src={c.img} alt={c.name} className="condition-photo" />
            <p>{c.name}</p>
          </div>
        ))}
      </div>

      <h2>Most common symptoms</h2>
      <div className="symptom-grid">
        {symptoms.map((s) => (
          <div key={s.name} className="symptom-card" onClick={() => goToDoctors(s.name)}>
            <img src={s.img} alt={s.name} className="symptom-photo" />
            <p>{s.name}</p>
          </div>
        ))}
      </div>

      <h2>Categories</h2>
      <div className="category-grid">
        {categories.map((c) => (
          <div key={c.title} className="category-card" onClick={() => goToDoctors(c.title)}>
            <img src={c.img} alt={c.title} className="category-photo" />
            <b>{c.title}</b>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>

      <h2>What patients say</h2>
      <div className="review-card">
        <b>⭐ 4.8 - Excellent</b>
        <p>"Consulted Dr. Sharma for skin issue. Very patient and explained everything clearly. Highly recommended."</p>
        <span>- Patient from {location}</span>
      </div>

      <h2 id="all-spec">All specialties</h2>
      <div className="all-spec-grid">
        {allSpecialties.map((s) => (
          <div key={s} className="all-spec-card" onClick={() => goToDoctors(s)}>{s}</div>
        ))}
      </div>
    </div>
  );
}

export default FindDoctors;