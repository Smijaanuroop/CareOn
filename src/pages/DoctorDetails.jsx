import { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getDoctorDetails } from "../data/doctordetails";
import { getDoctorById, getDoctorClinic } from "../data/doctors";
import { toast } from "react-toastify";
import "./DoctorDetails.css";

export default function DoctorDetails({ location = "Whitefield", setLocation }) {
  const navigate = useNavigate();
  const { id: paramId } = useParams();
  const [searchParams] = useSearchParams();
  const [doctor, setDoctor] = useState(null);
  const [error, setError] = useState("");
  // FIX 1: Start with clinic, not video. We will auto-correct after doctor loads below.
  const [mode, setMode] = useState("clinic");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [currentLocation, setCurrentLocation] = useState(
    () => localStorage.getItem("location") || location || "Whitefield"
  );

  useEffect(() => {
    if (location && location !== currentLocation) {
      setCurrentLocation(location);
    }
  }, [location]);

  useEffect(() => {
    const saved = localStorage.getItem("location");
    if (saved && saved !== currentLocation) {
      setCurrentLocation(saved);
    }
  }, []);

  const id = paramId || searchParams.get("id");

  useEffect(() => {
    try {
      if (!id) {
        setError("Doctor not found! Please go back and select a doctor again.");
        return;
      }
      const basic = getDoctorById(id);
      if (!basic) {
        setError("Doctor not found! This doctor may have been removed.");
        return;
      }
      const extra = getDoctorDetails(id);
      const merged = { ...basic, ...extra };
      setDoctor(merged);

      // FIX 2 - GENERAL: Master truth is doctors.js (basic.video / basic.physical)
      // If no video -> force clinic. If no clinic -> force video.
      // Works for Ranga Naik + any future doctor, no name check.
      if (basic.video === false) {
        setMode("clinic");
      } else if (basic.physical === false) {
        setMode("video");
      } else {
        setMode("clinic"); // Both available -> default clinic, like Practo
      }
      setSelectedSlot("");
    } catch (err) {
      console.log("Error in DoctorDetails", err);
      setError("Something went wrong. Please try again.");
    }
  }, [id]);

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/in-person");
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: doctor ? doctor.name : "Doctor",
      text: doctor ? `${doctor.spec} • ${doctor.exp} Years experience` : "Doctor",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied!");
      }
    } catch (e) {
      if (e.name === "AbortError") return;
      console.log("Share error", e);
      toast.error("Could not share. Please try again.");
    }
  };

  const handleClinicChange = (area) => {
    try {
      setCurrentLocation(area);
      localStorage.setItem("location", area);
      if (setLocation) setLocation(area);
    } catch (err) {
      console.log("Location error", err);
    }
  };

  const handleBook = () => {
    if (!selectedSlot) {
      toast.error("Please select a slot first!");
      return;
    }
    try {
      const clinicData = getDoctorClinic(doctor, currentLocation);
      const feeValue = mode === "video" ? doctor.feesVideo : clinicData.feesPhysical;
      const bookingType = mode === "video" ? "Video" : "Physical";

      const old = JSON.parse(localStorage.getItem("appointments") || "[]");

      const isDuplicate = old.some(
        (a) =>
          String(a.doctorId) === String(doctor.id) &&
          a.date === "Today" &&
          a.time === selectedSlot &&
          a.type === bookingType
      );

      if (isDuplicate) {
        toast.error(`Already booked! You already have ${doctor.name} Today at ${selectedSlot} (${bookingType}). Please choose a different slot.`);
        navigate("/appointments");
        return;
      }

      const newAppt = {
        id: Date.now(),
        doctorId: doctor.id,
        doctorName: doctor.name,
        spec: doctor.spec,
        fees: feeValue,
        clinic: clinicData.clinic,
        area: clinicData.area,
        location: currentLocation,
        type: bookingType,
        date: "Today",
        time: selectedSlot,
      };
      localStorage.setItem("appointments", JSON.stringify([...old, newAppt]));
      toast.success("Appointment booked successfully!");
      navigate("/appointments");
    } catch (err) {
      console.log("Booking error", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  if (error) return <div style={{ padding: "20px" }}><p style={{ color: "red" }}>{error}</p><button onClick={goBack}>← Go Back</button></div>;
  if (!doctor) return <p style={{ padding: "20px" }}>Loading doctor details...</p>;

  // FIX 3 - GENERAL SAFETY: Ignore doctordetails.js video slots/fees if doctors.js says video: false
  const hasVideo = doctor.video === true;
  const hasClinic = doctor.physical === true;
  const hasBoth = hasVideo && hasClinic;

  const clinic = getDoctorClinic(doctor, currentLocation);
  const fee = mode === "video" ? doctor.feesVideo : clinic.feesPhysical;
  // If hasVideo is false, videoSlots = [] even if doctordetails.js still has ["02:30 PM", "03:45 PM"]
  const slots = mode === "video"
    ? (hasVideo ? (doctor.slots?.video || []) : [])
    : (doctor.slots?.clinic || []);
  const clinicIndex = doctor.clinics ? doctor.clinics.findIndex(c => c.area === currentLocation) : 0;
  const barPercent = doctor.clinics && doctor.clinics.length > 0 ? ((clinicIndex + 1) / doctor.clinics.length) * 100 : 100;

  return (
    <div className="details-page">
      <div className="details-top">
        <span className="details-back" onClick={goBack}>←</span>
        <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "12px" }}>
          <span onClick={handleShare} style={{ cursor: "pointer", fontSize: "18px" }}>↗</span>
          <span>⭐</span>
        </span>
      </div>

      <h2>{doctor.name}</h2>
      <p>{doctor.spec} • {doctor.degree}</p>
      <p>{doctor.exp} Years experience • {clinic.area}, {doctor.city}{clinic.distance ? ` • ${clinic.distance} away` : ""}</p>

      <p className="location-label">📍 {currentLocation}</p>
      {doctor.clinics && doctor.clinics.length > 0 && (
        <>
          <div className="clinic-pills">
            {doctor.clinics.map((c) => (
              <button
                key={c.area}
                className={c.area === currentLocation ? "clinic-pill active" : "clinic-pill"}
                onClick={() => handleClinicChange(c.area)}
              >
                {c.area === currentLocation ? "✓ " : "📍 "}{c.area} • {c.distance}
              </button>
            ))}
          </div>

          <div className="clinic-progress">
            <div className="clinic-progress-fill" style={{ width: `${barPercent}%` }}></div>
          </div>
        </>
      )}

      <div className="details-stats">
        <span>⭐ {doctor.rating}%</span>
        <span>{doctor.stories} Patient Stories</span>
        <span>{doctor.patients} Patients</span>
      </div>

      {/* FIX 4: Toggle only if BOTH, single label if ONLY ONE */}
      {hasBoth ? (
        <div className="details-toggle">
          <button className={mode === "clinic" ? "active" : ""} onClick={() => { setMode("clinic"); setSelectedSlot(""); }}>🏥 Clinic Visit</button>
          <button className={mode === "video" ? "active-video" : ""} onClick={() => { setMode("video"); setSelectedSlot(""); }}>📹 Video Consult</button>
        </div>
      ) : (
        <div className="details-toggle">
          {hasClinic && <button className="active">🏥 Clinic Visit</button>}
          {hasVideo && <button className="active-video">📹 Video Consult</button>}
        </div>
      )}

      <div className="details-box">
        <div className="details-box-top">
          <div><b>{mode === "video" ? "Video Consultation" : "Clinic Visit"}</b><p>7 Day free follow-up</p></div>
          <b>₹{fee} fee</b>
        </div>
        <div className="slot-dates">
          {(doctor.slotDates || []).map((d, i) => <span key={i}>{d}</span>)}
        </div>
        <div className="slots">
          {slots.map((s, i) => (
            <button key={i} className={selectedSlot === s ? "slot active" : "slot"} onClick={() => setSelectedSlot(s)}>{s}</button>
          ))}
        </div>
        {slots.length === 0 && <p>No slots available for {mode}. Try other mode.</p>}
        <p className="view-all">View all slots</p>
      </div>

      <h3>{doctor.stories} Patient Stories</h3>
      <p className="stories-sub">These stories represent patient opinions and experiences.</p>
      {doctor.storiesList && doctor.storiesList.length > 0 ? (
        <div className="story-card">
          <p><b>✔ {doctor.storiesList[0].name}</b> • {doctor.storiesList[0].time}</p>
          <p>{doctor.storiesList[0].visited}</p>
          <p>👍 I recommend this doctor!</p>
          <p>{doctor.storiesList[0].text}</p>
        </div>
      ) : <p>No stories yet.</p>}

      <h3>Surgeries & treatments</h3>
      {(doctor.treatments || []).map((t, i) => <p key={i}>🩺 {t}</p>)}

      <h3>Clinic Details</h3>
      <div className="clinic-card">
        <b>{clinic.clinic}</b>
        <p>{clinic.area}, {doctor.city}{clinic.distance ? ` • ${clinic.distance} away` : ""}</p>
        <p>₹{clinic.feesPhysical} In-clinic fees • Showing for {currentLocation} • Languages: {(doctor.languages || []).join(", ")}</p>
        <p><b>Timings</b></p>
        <p>Sat: {doctor.timings?.sat}</p>
        <p>Sun: {doctor.timings?.sun}</p>
        <div className="clinic-btns"><button>📞 Contact Clinic</button><button>📍 Get Directions</button></div>
      </div>

      <h3>About The Doctor</h3>
      <p>{doctor.listed}</p>
      <p><b>{doctor.degree}</b></p>
      <p>✔ {doctor.verified}</p>
      <p>{doctor.about}</p>
      <p><b>Education</b></p>
      <p>{doctor.education}</p>
      <p className="report">Report an issue 🚩</p>

      <div className="details-bottom">
        <button className="consult-now" onClick={handleBook}>
          {mode === "video" ? "Consult Now" : "Book Clinic Visit"}
        </button>
      </div>
    </div>
  );
}