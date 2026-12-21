import "./VideoSummary.css";
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getVideoDoctors } from "../data/doctors";
import { getDoctorDetails } from "../data/doctordetails";
import { toast } from "react-toastify";

export default function VideoSummary() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const spec = searchParams.get("spec") || "General Physician";
  const from = searchParams.get("from") || "consult-doctor";
  const doctors = getVideoDoctors(spec);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    if (showAll) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [showAll]);

  const handlePay = () => {
    const top = doctors[0] || { id: "assigned", name: "Top Available Doctor", spec: spec };
    try {
      const old = JSON.parse(localStorage.getItem("appointments") || "[]");
      const isDuplicate = old.some(
        (a) =>
          String(a.doctorId) === String(top.id) &&
          a.date === "Today" &&
          a.time === "In 15 mins" &&
          a.type === "Video"
      );
      if (isDuplicate) {
        toast.error(`Already booked! You already have ${top.name} Today at In 15 mins (Video). Please check Appointments.`);
        navigate("/appointments");
        return;
      }
      const newAppt = {
        id: Date.now(),
        doctorId: top.id,
        doctorName: top.name,
        spec: top.spec,
        fees: 679.15,
        clinic: "Video Consult",
        area: "Online",
        location: "Online",
        type: "Video",
        date: "Today",
        time: "In 15 mins",
      };
      localStorage.setItem("appointments", JSON.stringify([...old, newAppt]));
      toast.success("Video consultation booked successfully!");
      navigate("/appointments");
    } catch (err) {
      console.log("Booking error in VideoSummary", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const goBack = () => {
    if (from === "consult-choice") navigate(`/consult?spec=${encodeURIComponent(spec)}`);
    else navigate(`/consult-doctor?spec=${encodeURIComponent(spec)}`);
  };

  return (
    <div className="video-page">
      <div className="video-top">
        <button type="button" className="close-btn" onClick={goBack}>←</button>
        <b className="video-title">Consultation with {/^[AEIOU]/i.test(spec) ? "an" : "a"} {spec}</b>
      </div>

      <div className="video-card">
        <p className="video-label">WE WILL ASSIGN YOU A TOP DOCTOR FROM BELOW</p>
        <p className="video-sub">Online doctors available now • Consult in 15 mins</p>

        {doctors.length === 0 && <p className="video-empty">No specific doctor selected - Our team will assign the best available {spec} for you.</p>}

        {doctors.slice(0, 3).map((d) => (
          <div className="video-doc" key={d.id}>
            <div className="video-avatar">👩‍⚕️</div>
            <div className="video-info">
              <div className="video-doc-top">
                <b className="video-doc-name">{d.name}</b>
                <span className="video-check">✓ Verified</span>
              </div>
              <p className="video-doc-line">{d.spec} • {d.exp} Years Experience</p>
              <p className="video-doc-line">⭐ {d.rating}% Liked • {d.patients} Patients</p>
              <p className="video-doc-line">{(() => {
                const full = getDoctorDetails(d.id);
                return full?.degree || d.degree || "MBBS • MD";
              })()}</p>
              <span className="video-lang">{(d.languages || []).join(" • ")}</span>
            </div>
          </div>
        ))}

        {doctors.length > 3 && (
          <button type="button" className="video-view-all" onClick={() => setShowAll(true)}>
            View All {doctors.length} Online Doctors →
          </button>
        )}
      </div>

      <div className="video-price">
        <div>
          <span className="old-price">₹799</span>
          <b>₹679.15</b>
          <p>Includes GST • Instant consult</p>
        </div>
      </div>

      <div className="video-bottom">
        <button type="button" className="pay-btn" onClick={handlePay}>
          Pay and Consult
        </button>
        <p className="video-note">Top doctor will be assigned instantly after payment</p>
      </div>

      {showAll && (
        <div onClick={() => setShowAll(false)} className="modal-bg">
          <div onClick={(e) => e.stopPropagation()} className="modal-box">
            <div className="modal-head">
              <b>All Online {spec}s ({doctors.length})</b>
              <button type="button" className="close-btn" onClick={() => setShowAll(false)}>✕</button>
            </div>
            <p className="modal-sub">Online doctors available now • First available doctor will be assigned</p>

            <div className="modal-list">
              {doctors.map((d) => (
                <div key={d.id} className="modal-doc">
                  <div className="video-avatar">👩‍⚕️</div>
                  <div className="video-info">
                    <div className="video-doc-top">
                      <b className="video-doc-name">{d.name}</b>
                      <span className="video-check">● ONLINE • ✓ Verified</span>
                    </div>
                    <p className="video-doc-line">{d.spec} • {d.exp} Years Experience</p>
                    <p className="video-doc-line">⭐ {d.rating}% Liked • {d.patients} Patients</p>
                    <p className="video-doc-line">{(() => {
                      const full = getDoctorDetails(d.id);
                      return full?.degree || d.degree || "MBBS • MD";
                    })()}</p>
                    <span className="video-lang">{(d.languages || []).join(" • ")}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="modal-foot">
              <button type="button" className="modal-close-btn" onClick={() => setShowAll(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}