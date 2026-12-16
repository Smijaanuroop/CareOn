// src/pages/FindDoctors.jsx
import { useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";

const SPECIALTIES = [
  { name: "General physician", icon: "🩺" },
  { name: "Skin & Hair", icon: "✨" },
  { name: "Women's health", icon: "👩" },
  { name: "Dental care", icon: "🦷" },
  { name: "Child specialist", icon: "👶" },
  { name: "Ear, nose, throat", icon: "👂" },
  { name: "Mental wellness", icon: "🧠" },
  { name: "Orthopedist", icon: "🦴" },
];

const CONDITIONS = [
  { name: "Vertigo", desc: "Find doctors who treat dizziness & balance issues" },
  { name: "Kidney stones", desc: "Find doctors for kidney stones & pain" },
  { name: "Gall stones", desc: "Find doctors for gall bladder issues" },
  { name: "Chronic pain", desc: "Find doctors for long-term pain relief" },
];

const SYMPTOMS = [
  "Headache", "Stomach pain", "Fever", "Vertigo",
  "Cold & cough", "Viral flu", "Diarrhea", "Constipation"
];

const CATEGORIES = [
  { name: "Skin and hair issues", desc: "Find doctors who treat acne, hair fall, rashes" },
  { name: "Women's health", desc: "Find doctors for PCOD, pregnancy, periods" },
  { name: "Chronic problems", desc: "Find doctors for diabetes, BP, thyroid" },
  { name: "Bone and joint", desc: "Find doctors for back pain, knee pain" },
  { name: "Sexual health", desc: "Find doctors for sexual health issues" },
];

export default function FindDoctors() {
  const { location } = useOutletContext();
  const navigate = useNavigate();

  const openSpecialty = (spec) => {
    // Goes to doctors list filtered by specialty + location
    navigate(`/doctors?spec=${encodeURIComponent(spec)}&area=${location}`);
  };

  return (
    <div className="bg-white pb-10">
      {/* Search */}
      <div className="p-4">
        <input
          placeholder="Search symptoms / specialties"
          className="w-full border rounded-full px-4 py-3 text-sm outline-none"
          onFocus={() => navigate("/search")}
        />
        <p className="text-xs text-gray-500 mt-2">In {location} • Showing doctors near you</p>
      </div>

      {/* Most searched specialties */}
      <h2 className="px-4 font-semibold">Most searched specialties</h2>
      <div className="grid grid-cols-4 gap-3 p-4">
        {SPECIALTIES.map((s) => (
          <button key={s.name} onClick={() => openSpecialty(s.name)} className="flex flex-col items-center gap-1">
            <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-2xl">{s.icon}</div>
            <span className="text-[11px] text-center leading-tight">{s.name}</span>
          </button>
        ))}
      </div>
      <p className="px-4 text-blue-600 text-sm font-medium cursor-pointer">View All Specialties →</p>

      {/* Conditions */}
      <h2 className="px-4 font-semibold mt-6">Conditions that can be treated</h2>
      <div className="flex gap-3 overflow-x-auto p-4">
        {CONDITIONS.map((c) => (
          <div key={c.name} onClick={() => openSpecialty(c.name)} className="min-w-[200px] border rounded-xl p-3 cursor-pointer">
            <p className="font-medium text-sm">{c.name}</p>
            <p className="text-xs text-gray-500 mt-1">{c.desc}</p>
            <p className="text-blue-600 text-xs mt-2">Find doctors →</p>
          </div>
        ))}
      </div>

      {/* Symptoms */}
      <h2 className="px-4 font-semibold">Most common symptoms</h2>
      <div className="flex flex-wrap gap-2 p-4">
        {SYMPTOMS.map((sym) => (
          <button key={sym} onClick={() => openSpecialty(sym)} className="border rounded-full px-3 py-1.5 text-xs">{sym}</button>
        ))}
      </div>

      {/* Categories */}
      <h2 className="px-4 font-semibold">Categories</h2>
      <div className="grid grid-cols-2 gap-3 p-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.name} onClick={() => openSpecialty(cat.name)} className="border rounded-xl p-3 cursor-pointer">
            <p className="font-medium text-sm">{cat.name}</p>
            <p className="text-xs text-gray-500 mt-1">{cat.desc}</p>
          </div>
        ))}
      </div>

      {/* All specialties */}
      <h2 className="px-4 font-semibold">All specialties</h2>
      <div className="grid grid-cols-4 gap-3 p-4">
        {SPECIALTIES.map((s) => (
          <button key={s.name} onClick={() => openSpecialty(s.name)} className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-xl">{s.icon}</div>
            <span className="text-[11px] text-center">{s.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}