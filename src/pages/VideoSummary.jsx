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

      // FIX: Block duplicate - Same top doctor + Today + In 15 mins + Video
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

  return (
    <div className="video-page">
      <div className="video-top">
        <span className="video-back" onClick={() => {
            if (from === "consult-choice") navigate(`/consult?spec=${encodeURIComponent(spec)}`);
          else navigate(`/consult-doctor?spec=${encodeURIComponent(spec)}`);
        }}>←</span>
        <b className="video-title">Consultation with {/^[AEIOU]/i.test(spec) ? "an" : "a"} {spec}</b>
      </div>

      <div className="video-card">
        <p className="video-label">WE WILL ASSIGN YOU A TOP DOCTOR FROM BELOW</p>
        <p className="video-sub">Online doctors available now • Consult in 15 mins</p>

        {doctors.length === 0 && <p style={{ padding: 16 }}>No specific doctor selected - Our team will assign the best available {spec} for you.</p>}

        {doctors.slice(0, 3).map((d) => (
          <div className="video-doc" key={d.id} style={{ alignItems: "flex-start" }}>
            <div style={{ width: 48, height: 48, minWidth: 48, background: "#F2F2F2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0, alignSelf: "flex-start", marginTop: 0 }}>👩‍⚕️</div>
            <div className="video-info" style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <b style={{ fontSize: 14, color: "#201E2C", lineHeight: 1.2, margin: 0, paddingTop: 2, display: "inline-block" }}>{d.name}</b>
                <span className="video-check" style={{ fontSize: 10, fontWeight: 800, color: "#1A7F4B", background: "#EFF8F1", padding: "4px 8px", borderRadius: 20, whiteSpace: "nowrap", flexShrink: 0, alignSelf: "flex-start", marginTop: 2 }}>✓ Verified</span>
              </div>
              <p style={{ margin: "3px 0", fontSize: 12, color: "#485563" }}>{d.spec} • {d.exp} Years Experience</p>
              <p style={{ margin: "3px 0", fontSize: 12, color: "#485563" }}>⭐ {d.rating}% Liked • {d.patients} Patients</p>
              <p style={{ margin: "3px 0", fontSize: 12, color: "#485563" }}>{(() => {
                const full = getDoctorDetails(d.id);
                return full?.degree || d.degree || "MBBS • MD";
              })()}</p>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#4B5563", background: "#F3F4F6", border: "1px solid #D1E7D6", padding: "4px 8px", borderRadius: 20, display: "inline-block", marginTop: 4 }}>{(d.languages || []).join(" • ")}</span>
            </div>
          </div>
        ))}

        {doctors.length > 3 && (
          <button
            onClick={() => setShowAll(true)}
            style={{ width: "100%", marginTop: 12, padding: "12px", borderRadius: 12, border: "1px solid #7B2FF7", background: "#F3EFFF", color: "#7B2FF7", fontWeight: 700, cursor: "pointer" }}
          >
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
        <button className="pay-btn" onClick={handlePay}>
          Pay and Consult
        </button>
        <p className="video-note">Top doctor will be assigned instantly after payment</p>
      </div>

      {showAll && (
        <div onClick={() => setShowAll(false)} className="modal-bg">
          <div onClick={(e) => e.stopPropagation()} className="modal-box">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0, padding: "16px 16px 8px 16px" }}>
              <b>All Online {spec}s ({doctors.length})</b>
              <button onClick={() => setShowAll(false)} style={{ width: 32, height: 32, borderRadius: "50%", border: "1px solid #ddd", background: "#fff", cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <p style={{ color: "#666", fontSize: 13, margin: "0 16px 8px 16px", flexShrink: 0 }}>Online doctors available now • First available doctor will be assigned</p>

            <div style={{ flex: 1, minHeight: 0, overflowY: "auto", overscrollBehavior: "contain", padding: "0 16px 8px 16px", scrollbarWidth: "thin" }}>
              {doctors.map((d) => (
                <div key={d.id} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px", marginBottom: "10px", background: "#F1ECF8F", borderRadius: "12px", border: "1px solid #E4D7F9" }}>
                  <div style={{ width: 48, height: 48, minWidth: 48, background: "#F1ECF8", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0, alignSelf: "flex-start", marginTop: 0 }}>👩‍⚕️</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                      <b style={{ fontSize: 14, color: "#201E2C", lineHeight: 1.2, margin: 0, paddingTop: 2, display: "inline-block" }}>{d.name}</b>
                      <span style={{ fontSize: 10, fontWeight: 800, color: "#1A7F4B", background: "#EFF8F1", padding: "4px 8px", borderRadius: 20, whiteSpace: "nowrap", flexShrink: 0, alignSelf: "flex-start", marginTop: 2 }}>● ONLINE • ✓ Verified</span>
                    </div>
                    <p style={{ margin: "3px 0", fontSize: 12, color: "#485563" }}>{d.spec} • {d.exp} Years Experience</p>
                    <p style={{ margin: "3px 0", fontSize: 12, color: "#485563" }}>⭐ {d.rating}% Liked • {d.patients} Patients</p>
                    <p style={{ margin: "3px 0", fontSize: 12, color: "#485563" }}>{(() => {
                      const full = getDoctorDetails(d.id);
                      return full?.degree || d.degree || "MBBS • MD";
                    })()}</p>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#4B5563", background: "#F3F4F6", border: "1px solid #D1E7D6", padding: "4px 8px", borderRadius: 20, display: "inline-block", marginTop: 4 }}>{(d.languages || []).join(" • ")}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ padding: "12px 16px 16px 16px", borderTop: "1px solid #E4E7F6", flexShrink: 0 }}>
              <button onClick={() => setShowAll(false)} style={{ width: "100%", padding: "12px", borderRadius: 12, border: "none", background: "#7B2FF7", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}