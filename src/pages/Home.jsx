import { useState, useRef, useEffect } from "react";
import './Home.css';

export default function Home() {
const [activeDot, setActiveDot] = useState(0);
const [activeTab, setActiveTab] = useState('general');
const sliderRef = useRef(null);

useEffect(() => {
  const timer = setInterval(() => {
    const next = (activeDot + 1) % 4;
    setActiveDot(next);
    sliderRef.current?.scrollTo({ left: next * 364, behavior: 'smooth' });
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
<div className="promo-slider" ref={sliderRef}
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
  const el = e.currentTarget; //  use currentTarget, not target
  // const index = Math.round(el.scrollLeft / 348);
  // console.log("scroll", el.scrollLeft, index); //  for testing
  const index = Math.round(el.scrollLeft / 364);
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


<div className="promo-dots">
  {[0,1,2,3].map((i) => (
    <span key={i} className={activeDot === i ? "dot active" : "dot"}
      onClick={() => {
        setActiveDot(i);
        sliderRef.current?.scrollTo({ left: i * 364, behavior: 'smooth' });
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
        <div key={doc.name} className="speciality-card">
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

<div className="qa2-scroll">
  <div className="qa2-card">
    <div className="qa2-top"><span>👥</span><div><b>Community Question</b><p>1d ago</p></div></div>
    <p className="qa2-q">Hi<br/>My child is 2years 9 months old now. His weight is same as one y...</p>
    <b className="qa2-ans">Expert Answered →</b>
    <div className="qa2-foot"><span>👁 21</span><span>↗ Share</span></div>
  </div>

  <div className="qa2-card">
    <div className="qa2-top"><span>👥</span><div><b>Community Question</b><p>1d ago</p></div></div>
    <p className="qa2-q">Hi Dr, I'm 62 years old and What screenings or blood tests are recommended?</p>
    <b className="qa2-ans">Expert Answered →</b>
    <div className="qa2-foot"><span>👁 21</span><span>↗ Share</span></div>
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
    <p className="stats-num">5 Lakh+</p>
    <p className="stats-label">DOCTORS</p>
  </div>
  <div className="stats-item">
    <p className="stats-num stats-num-bold">30 Crore+</p>
    <p className="stats-label">USERS</p>
  </div>
  <div className="stats-item">
    <p className="stats-num stats-num-small">2.5 Lakh+</p>
    <p className="stats-label">ESTABLISHMENTS REGISTERED</p>
  </div>
  <p className="stats-logo">●CareOn●</p>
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
