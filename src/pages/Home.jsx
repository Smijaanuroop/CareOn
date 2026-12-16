import { useOutletContext } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
const { location, setLocation } = useOutletContext();
const [searchText, setSearchText] = useState("");
const navigate = useNavigate();
const [activeDot, setActiveDot] = useState(0);
const [activeTab, setActiveTab] = useState('general');
const sliderRef = useRef(null);

// FIX 1 - Auto slide WITHOUT fighting your swipe - No more ghost!
useEffect(() => {
  const timer = setInterval(() => {
    const el = sliderRef.current;
    if (!el) return;
    // If user is dragging, DON'T auto slide!
    if (el.dataset.down === "1") return;
    const w = el.clientWidth; // Use real width, not 364!
    const next = (activeDot + 1) % 4;
    setActiveDot(next);
    el.scrollTo({ left: next * w, behavior: 'smooth' });
  }, 3000);
  return () => clearInterval(timer);
}, [activeDot]);

const doctors = {
  general: [
    { name: 'General Physician', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400' },
    { name: "Women's Health", img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400' },
    { name: 'Skin Specialist', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400' },
    { name: 'Dentist', img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400' },
    { name: 'Eye Specialist', img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400' },
    { name: 'Ear, Nose & Throat', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400' },
  ],
  advanced: [
    { name: 'Cardiologist', img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400' },
    { name: 'Neurologist', img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400' },
    { name: 'Orthopedic', img: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400' },
    { name: 'Pediatrician', img: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=400' },
    { name: 'Psychiatrist', img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400' },
    { name: 'Oncologist', img: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?w=400' },
  ]
};

  return (
    <div className="page">
      <div className="home-page">
        <div className="top" onClick={() => navigate("/location", { state: { returnTo: "/" } })} style={{ cursor: "pointer" }}>
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.58 2 4 5.58 4 10c0 5.25 7 11 7.3 11.2a1 1 0 0 0 1.4 0C13 21 20 15.25 20 10c0-4.42-3.58-8-8-8Z" fill="#28318C"/><circle cx="12" cy="10" r="3.5" fill="white"/></svg>
  <span>{location}</span>
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="#101120" strokeWidth="2.5" strokeLinecap="round"/></svg>
</div>
<div className="search-row">
  <span className="search-icon">🔍</span>
  <input
    className="home-search-input"
    placeholder='Describe symptoms, e.g. "fever and sore throat"...'
    value={searchText}
    onChange={(e) => setSearchText(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === 'Enter' && searchText.trim()) {
        navigate(`/search?q=${encodeURIComponent(searchText)}`);
      }
    }}
  />
  <span onClick={() => {
    if (searchText.trim()) navigate(`/search?q=${encodeURIComponent(searchText)}`);
  }}>✨</span>
</div>

<div style={{
  width: "100%",
  background: "#FFFFFF",
  borderRadius: "36px",
  padding: "16px",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  gap: "16px"
}}>

  <div className="consult-row">
  <div className="consult-card in-person" onClick={() => navigate("/in-person")} style={{ cursor: "pointer" }}>
    <p>In-Person<br/>Consultation</p>
    <img src="https://i.pravatar.cc/100?img=13" alt="" className="consult-img"/>
  </div>
  <div className="consult-card video" onClick={() => navigate("/in-person")} style={{ cursor: "pointer" }}>
    <p>Video<br/>Consultation</p>
    <img src="https://i.pravatar.cc/100?img=32" alt="" className="consult-img"/>
  </div>
</div>
  <div className="quick-actions">
    <div className="quick-item"><div className="quick-content"><div className="quick-icon">🧪</div><p>Book<br/>Lab Tests</p></div></div>
    <div className="quick-item"><div className="quick-content"><div className="quick-icon">🩺</div><p>Plan<br/>Surgeries</p></div></div>
    <div className="quick-item"><div className="quick-content"><div className="quick-icon">💊</div><p>Order<br/>Medicines</p></div></div>
    <div className="quick-item"><div className="quick-content"><div className="quick-icon">💙</div><p>Buy<br/>Subscriptions</p></div></div>
  </div>

</div>

{/* PROMO SLIDER - FIXED */}
<div className="promo-slider" ref={sliderRef}
  style={{ scrollSnapType: "x mandatory" }}
  onMouseDown={(e) => {
    const el = sliderRef.current;
    el.dataset.down = "1";
    el.dataset.startX = e.pageX;
    el.dataset.scrollLeft = el.scrollLeft;
  }}
  onMouseMove={(e) => {
    const el = sliderRef.current;
    if (el.dataset.down !== "1") return;
    el.scrollLeft = Number(el.dataset.scrollLeft) - (e.pageX - Number(el.dataset.startX));
  }}
  onMouseUp={() => { sliderRef.current.dataset.down = "0"; }}
  onMouseLeave={() => { sliderRef.current.dataset.down = "0"; }}
  onScroll={(e) => {
  const el = e.currentTarget;
  const index = Math.round(el.scrollLeft / el.clientWidth);
  if (index !== activeDot) setActiveDot(index);
}}>

  {/* Card 1 - Ask Care AI */}
  <div className="promo-card promo-teal" style={{ scrollSnapAlign: "center", flex: "0 0 100%" }}>
    <div>
      <h3>Ask Care AI</h3>
      <p>Get trustworthy, instant & free answers to your health queries</p>
      <button>Ask Now</button>
    </div>
    <span className="promo-star">✦</span>
  </div>

  {/* Card 2 - Explore CareOn */}
  <div className="promo-card promo-dark" style={{ scrollSnapAlign: "center", flex: "0 0 100%" }}>
    <div>
      <span className="careon-pill">✦ CareOn</span>
      <h3>Explore CareOn's<br/>services & features</h3>
      <button>Learn More</button>
    </div>
    <img src="/doctor2.jpg" alt="" />
  </div>

  {/* Card 3 - Affordable */}
  <div className="promo-card promo-blue" style={{ scrollSnapAlign: "center", flex: "0 0 100%" }}>
    <div>
      <h3>Affordable Procedures<br/>by Expert Doctors</h3>
      <button>Get Cost Estimate</button>
      <small>All insurances accepted & No Cost EMI available</small>
    </div>
  </div>

  {/* Card 4 - All things Men */}
  <div className="promo-card promo-light" style={{ scrollSnapAlign: "center", flex: "0 0 100%" }}>
    <div>
      <h3>All things Men</h3>
      <p>Expert sexual health.<br/>Safe. Private.</p>
      <button>Learn More</button>
    </div>
  </div>
</div>

<div className="promo-dots">
  {[0,1,2,3].map((i) => (
    <span key={i} className={activeDot === i ? "dot active" : "dot"}
      onClick={() => {
        setActiveDot(i);
        sliderRef.current?.scrollTo({ left: i * sliderRef.current.clientWidth, behavior: 'smooth' });
      }}
    ></span>
  ))}
</div>

<div className="speciality-section">
  <h3 className="section-title">Find doctors by speciality</h3>

  <div className="speciality-white-box">
    <div className="tabs">
      <button className={activeTab === 'general' ? 'tab active' : 'tab'} onClick={() => setActiveTab('general')}>General Care</button>
      <button className={activeTab === 'advanced' ? 'tab active' : 'tab'} onClick={() => setActiveTab('advanced')}>Advanced Care</button>
    </div>

    <div className="speciality-grid">
      {doctors[activeTab].map((doc) => (
       <div key={doc.name} className="speciality-card" onClick={() => navigate(`/consult?spec=${encodeURIComponent(doc.name)}`)}>
          <img src={doc.img} alt={doc.name} />
          <p>{doc.name}</p>
        </div>
      ))}
    </div>
  </div>
</div>

<div className="qa2-head">
  <h3>Free Expert Q&A</h3>
  <span>Explore all ›</span>
</div>

{/* Q&A - FIXED - NO GHOST */}
<div className="qa2-scroll" style={{ scrollSnapType: "x mandatory" }}>
  <div className="qa2-card" style={{ scrollSnapAlign: "center", flex: "0 0 88%" }}>
    <div className="qa2-top"><span>👥</span><div><b>Community Question</b><p>1d ago</p></div></div>
    <p className="qa2-q">Hi<br/>My child is 2years 9 months old now. His weight is same as one y...</p>
    <b className="qa2-ans">Expert Answered →</b>
    <div className="qa2-foot"><span>👁 201</span><span>↗ Share</span></div>
  </div>

  <div className="qa2-card" style={{ scrollSnapAlign: "center", flex: "0 0 88%" }}>
    <div className="qa2-top"><span>👥</span><div><b>Community Question</b><p>1d ago</p></div></div>
    <p className="qa2-q">Hi Dr, I'm 62 years old and What screenings or blood tests are recommended?</p>
    <b className="qa2-ans">Expert Answered →</b>
    <div className="qa2-foot"><span>👁 124</span><span>↗ Share</span></div>
  </div>
</div>

<div className="query-banner">
  <div className="query-icon"></div>
  <div className="query-text">
    <p className="query-title">Got a health query? <span className="query-free">Free</span></p>
    <p className="query-sub">Ask and get answers from experts for free</p>
  </div>
  <div className="query-arrow">›</div>
</div>

<div className="stats-block">
  <div className="stats-item">
    <p className="stats-num">8 Lakh+</p>
    <p className="stats-label">DOCTORS</p>
  </div>
  <div className="stats-item">
    <p className="stats-num stats-num-bold">30 Crore+</p>
    <p className="stats-label">USERS</p>
  </div>
  <div className="stats-item">
    <p className="stats-num stats-num-small">3.5 Lakh+</p>
    <p className="stats-label">ESTABLISHMENTS REGISTERED</p>
  </div>
  <p className="stats-logo">●CareOn●</p>
  </div>
  </div>
</div>
  );
}