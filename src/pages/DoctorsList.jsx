import { getPhysicalDoctors, getVideoDoctors, getClinicAd } from "../data/doctors";
import "./DoctorsList.css";
import { useNavigate, useSearchParams, useOutletContext } from "react-router-dom";
import { useState } from "react";

export default function DoctorsList() {
  const navigate = useNavigate();
  const { location } = useOutletContext();
  const [searchParams] = useSearchParams();
  const typeFromPrev = searchParams.get("type") || "clinic";
  const [mode, setMode] = useState(typeFromPrev === "video" ? "video" : "physical");
  const spec = searchParams.get("spec") || "General Physician";
  const from = searchParams.get("from") || "consult";
  const physicalDoctors = getPhysicalDoctors(spec);
  const videoDoctors = getVideoDoctors(spec);
  const ad = getClinicAd(spec);

  return (
    <div className="doc-page">
      <div className="doc-top">
        <span onClick={() => {
          if (from === "in-person") navigate("/in-person");
          else navigate(`/consult?spec=${encodeURIComponent(spec)}`);
        }} style={{ cursor: "pointer" }}>←</span>
        <b>Doctors for {spec} in {location || "Bangalore"}</b>
      </div>

      <div className="doc-tabs">
        <button className={mode === "physical" ? "tab active" : "tab"} onClick={() => setMode("physical")}>🏠 Physical Appointment</button>
        <button className={mode === "video" ? "tab active" : "tab"} onClick={() => setMode("video")}>🎥 Video Consult <small>+ Connect Instantly!</small></button>
      </div>

      <div className="doc-filters">
        <button>☰ Filters</button>
        <button>{mode === "physical" ? "Female Doctor" : "Now or Later"}</button>
        <button>{mode === "physical" ? "20+ Patient Stories" : "Available Today"}</button>
      </div>

      {mode === "physical" ? (
        <div>
          {/* AD - FIXED: */}
          <div className="doc-ad">
            <b>{ad.name}</b>
            <p>{ad.count} Doctor Available for {ad.spec} • {ad.exp}</p>
            <p>▲ {ad.rating} • {ad.stories}</p>
            <p>{ad.area} • {ad.fees}</p>
            <div className="doc-ad-btns">
            <button onClick={(e) => { e.stopPropagation(); navigate(`/doctor/clinic`, { state: { clinic: ad } }); }}>View Profile</button>
            <button className="primary" onClick={(e) => { e.stopPropagation(); navigate(`/book-appointment`, { state: { clinic: ad.name, spec: ad.spec, fees: ad.fees } }); }}>Book Clinic Visit</button>
            </div>
            <span className="ad-badge">AD</span>
          </div>

          {physicalDoctors.length === 0 && (
              <div className="no-results">
                <p>No doctors found for {spec} in {location || "Bangalore"}.</p>
                <p>Try online consultation or change location.</p>
                <button onClick={() => setMode("video")}>Consult Online Doctors ›</button>
              </div>
            )}
          {physicalDoctors.map((d) => (
            <div className="doc-card" key={d.id} onClick={() => navigate(`/doctor/${d.id}`)} style={{ cursor: "pointer" }}>
              <b>{d.name}</b>
              <p>{d.spec}</p>
              <p>{d.exp} Years Experience</p>
              <div className="doc-stats">
                <span>👍 {d.rating}%</span>
                <span>✦ {d.stories} Patient Stories</span>
                <span>👥 {d.patients} Patients</span>
              </div>
              {d.tag && <span className="assured">✓ {d.tag}<small> Verified for quality care</small></span>}
              <p className="hospital">{d.clinic}</p>
              <p>{d.area}, {d.city}</p>
              <p style={{ display: "flex", justifyContent: "space-between" }}>
                <span>₹{d.feesPhysical} Consultation Fees</span>
                <span className="view-slots">View Slots →</span>
              </p>
              {d.nextAvailable && <p className="next">🕒 {d.nextAvailable}</p>}
              <div className="doc-btns">
                <button onClick={(e) => e.stopPropagation()}>📞 Call Hospital</button>
                <button className="primary" onClick={(e) => { e.stopPropagation(); navigate(`/doctor/${d.id}`); }}>Book Hospital Visit</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <p className="instant-title">✦ Doctors Available Instantly <small>Online from all over India</small></p>
          {videoDoctors.length === 0 && <p style={{ padding: 16 }}>No video doctors found for {spec}</p>}

          {videoDoctors.map((d) => (
            <div className="doc-card" key={d.id} onClick={() => navigate(`/doctor/${d.id}`)} style={{ cursor: "pointer" }}>
              <b>{d.name}</b>
              <p>{d.spec}</p>
              <p>{d.exp} Years Experience</p>
              <p className="online">● Online</p>
              <p>👍 {d.rating}% • {d.stories} Stories</p>
              <p>👥 {d.patients} Patients Treated</p>
              <p>₹{d.feesVideo} Video Fees • {d.nextAvailable}</p>
              <p>{(d.languages || []).join(", ")}</p>
              <button className="consult-now" onClick={(e) => { e.stopPropagation(); navigate(`/doctor/${d.id}`); }}>Book Video Consult</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}