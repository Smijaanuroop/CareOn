import { useState } from "react";
import './Home.css';

export default function Home() {
  const [activeDot, setActiveDot] = useState(0);
  const [tab, setTab] = useState('General');
  const specs = [
    { name: 'General Physician', img: 'https://i.pravatar.cc/200?img=12' },
    { name: "Women's Health", img: 'https://i.pravatar.cc/200?img=32' },
    { name: 'Skin Specialist', img: 'https://i.pravatar.cc/200?img=47' },
    { name: 'Dentist', img: 'https://i.pravatar.cc/200?img=68' },
    { name: 'Eye Specialist', img: 'https://i.pravatar.cc/200?img=15' },
    { name: 'Ear, Nose & Throat', img: 'https://i.pravatar.cc/200?img=53' },
  ];
  return (
    <div className="phone">
      <div className="phone-scroll">
      <div className="top">
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.58 2 4 5.58 4 10c0 5.25 7 11 7.3 11.2a1 1 0 0 0 1.4 0C13 21 20 15.25 20 10c0-4.42-3.58-8-8-8Z" fill="#2831BC"/><circle cx="12" cy="10" r="3.5" fill="white"/></svg>
  <span>Bangalore</span>
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="#101120" strokeWidth="2.5" strokeLinecap="round"/></svg>
</div>
        <div className="search-row">
  <div className="search">
    <span className="search-icon">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="11" cy="11" r="7" stroke="#101120" strokeWidth="2" />
    <path d="M16.5 16.5 L21 21" stroke="#101120" strokeWidth="2" strokeLinecap="round" />
  </svg>
</span>
    <span className="search-text">Search for Symptoms</span>
  </div>
 <button className="ai">
  <span className="ask-row">
    <span className="ask-line">Ask</span>
    <svg className="ai-sparkle" width="16" height="16" viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="aiGrad2" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="#67C1E0" />
          <stop offset="100%" stopColor="#7C74DA" />
        </linearGradient>
      </defs>
      <path d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z" fill="url(#aiGrad2)" />
      <circle cx="19" cy="5" r="2.2" fill="url(#aiGrad2)" />
      <circle cx="20" cy="18" r="1.5" fill="url(#aiGrad2)" />
    </svg>
  </span>
  <span className="care-line">Care Ai</span>
</button>
</div>

<div style={{
  width: "412px",
  background: "#FFFFFF",
  borderRadius: "36px",
  padding: "16px",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  gap: "16px"
}}>

  <div className="consult-row">
    <div className="consult-card in-person">
      <p>In-Person<br/>Consultation</p>
      <img src="https://i.pravatar.cc/100?img=13" alt="" className="consult-img" />
    </div>
    <div className="consult-card video">
      <p>Video<br/>Consultation</p>
      <img src="https://i.pravatar.cc/100?img=32" alt="" className="consult-img" />
    </div>
  </div>

  <div className="quick-actions">
    <div className="quick-item"><div className="quick-content"><div className="quick-icon">🧪</div><p>Book<br/>Lab Tests</p></div></div>
    <div className="quick-item"><div className="quick-content"><div className="quick-icon">🩺</div><p>Plan<br/>Surgeries</p></div></div>
    <div className="quick-item"><div className="quick-content"><div className="quick-icon">💊</div><p>Order<br/>Medicines</p></div></div>
    <div className="quick-item"><div className="quick-content"><div className="quick-icon">💙</div><p>Buy<br/>Subscriptions</p></div></div>
  </div>

</div>


{/* PROMO SLIDER */}
<div className="promo-slider" onScroll={(e) => {
  const el = e.currentTarget; //  use currentTarget, not target
  const index = Math.round(el.scrollLeft / 348);
  // console.log("scroll", el.scrollLeft, index); //  for testing
  setActiveDot(index);
}}>


  {/* Card 1 - Ask Care AI */}
  <div className="promo-card promo-teal">
    <div>
      <h3>Ask Care AI</h3>
      <p>Get trustworthy, instant & free answers to your health queries</p>
      <button>Ask Now</button>
    </div>
    <span className="promo-star">✦</span>
  </div>

  {/* Card 2 - Explore CareOn */}
  <div className="promo-card promo-dark">
    <div>
      <span className="careon-pill">✦ CareOn</span>
      <h3>Explore CareOn's<br/>services & features</h3>
      <button>Learn More</button>
    </div>
    <img src="/doctor2.jpg" alt="" />
  </div>

  {/* Card 3 - Affordable */}
  <div className="promo-card promo-blue">
    <div>
      <h3>Affordable Procedures<br/>by Expert Doctors</h3>
      <button>Get Cost Estimate</button>
      <small>All insurances accepted & No Cost EMI available</small>
    </div>
  </div>

  {/* Card 4 - All things Men */}
  <div className="promo-card promo-light"> 
    <div>
      <h3>All things Men</h3>
      <p>Expert sexual health.<br/>Safe. Private.</p>
      <button>Learn More</button>
    </div>
  </div>
</div>

{/* Dots */}
<div className="promo-dots">
  <span className={activeDot === 0 ? "dot active" : "dot"}></span>
  <span className={activeDot === 1 ? "dot active" : "dot"}></span>
  <span className={activeDot === 2 ? "dot active" : "dot"}></span>
  <span className={activeDot === 3 ? "dot active" : "dot"}></span>
</div>


  <h3 className="title">Find doctors by speciality</h3>
        <div className="tabs">
          <button className={tab === 'General' ? 'tab on' : 'tab'} onClick={() => setTab('General')}>General Care</button>
          <button className={tab === 'Advanced' ? 'tab on' : 'tab'} onClick={() => setTab('Advanced')}>Advanced Care</button>
        </div>

        <div className="grid">
          {specs.map(s => <div key={s.name} className="spec"><img src={s.img} alt="" /><p>{s.name}</p></div>)}
        </div>

        <div className="qa-head"><h3>Free Expert Q&A</h3><span>Explore all ›</span></div>
        <div className="qa">
          <p className="small">👤 Community Question • 1d ago</p>
          <p className="big">Hi<br />My child is 2 years 9 months old now. His weight is same as one y...</p>
          <p className="ans">✓ Expert Answered →</p>
          <div className="foot"><span>👁 21</span><span>↗ Share</span></div>
        </div>

        <div className="query"><span className="qicon">💬</span><div><h4>Got a health query?</h4><p>Ask and get answers from experts for free</p></div><span className="arrow">→</span></div>

        <div className="stats">
          <div><b>5 Lakh+</b><p>DOCTORS</p></div>
          <div><b>30 Crore+</b><p>USERS</p></div>
          <div><b>2.5 Lakh+</b><p>ESTABLISHMENTS REGISTERED</p></div>
          <div className="logo">●CareOn●</div>
        </div>
      </div>
      <div className="bottom-bar">
  <button className="nav-item active">
    <span className="nav-icon">⌂</span>
    <span>Home</span>
  </button>
  <button className="nav-item">
    <span className="nav-icon">🩺</span>
    <span>In-Person</span>
  </button>
  <button className="nav-item">
    <span className="nav-icon">📹</span>
    <span>Video Consult</span>
  </button>
  <button className="nav-item">
    <span className="nav-icon">👤</span>
    <span>Account</span>
  </button>
</div>
    </div>
  );
}