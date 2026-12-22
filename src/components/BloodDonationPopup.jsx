import { useState, useEffect } from "react";
import "./BloodDonationPopup.css";
import bloodCampImg from "../assets/blood-donation-camp.jpg"; // Put poster image here

export default function BloodDonationPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("bloodCampClosed")) return;
    const timer = setTimeout(() => setShow(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setShow(false);
    sessionStorage.setItem("bloodCampClosed", "yes");
  };

  if (!show) return null;

  return (
    <div className="blood-overlay" onClick={closePopup}>
      <div className="blood-popup" role="dialog" aria-modal="true" aria-label="Blood Donation Camp" onClick={(e) => e.stopPropagation()}>
        {/* ✕ OUTSIDE - Like Practo Screenshot */}
        <button type="button" className="blood-close-outside" onClick={closePopup} aria-label="Close popup">✕</button>

        <img src={bloodCampImg} alt="Blood Donation Camp" className="blood-banner-img" />

        <div className="blood-content">
          <h2>One Drop Can Save<br />A Whole <span>Life.</span></h2>
          <p className="blood-price">FREE Camp | Free Health Checkup</p>
          <a
            href="https://wa.me/919999999999?text=Hi%20CareOn,%20I%20want%20to%20register%20for%20Blood%20Donation%20Camp"
            target="_blank"
            rel="noreferrer"
            className="blood-cta"
          >
            REGISTER FREE
          </a>
          <p className="blood-small">📅 28 Dec 2026 • 9 AM - 4 PM • Bangaluru</p>
        </div>
      </div>
    </div>
  );
}