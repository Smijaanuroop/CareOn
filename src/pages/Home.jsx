import { useOutletContext } from "react-router-dom";
import { useState, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import PromoCarousel from "../components/PromoCarousel";
import './Home.css';

const homeSlides = [
  { className: "promo-teal", title: "Ask Care AI", sub: "Get trustworthy, instant & free answers to your health queries", button: "Ask Now", emoji: "✦" },
  { className: "promo-dark", pill: "✦ CareOn", title: "Explore CareOn's services & features", button: "Learn More", img: "/doctor2.jpg" },
  { className: "promo-blue", title: "Affordable Procedures by Expert Doctors", button: "Get Cost Estimate", small: "All insurances accepted & No Cost EMI available" },
  { className: "promo-light", title: "All things Men", sub: "Expert sexual health. Safe. Private.", button: "Learn More" },
];

export default function Home() {
  const { location, setLocation } = useOutletContext();
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('general');
  const tabGeneralRef = useRef(null);
  const tabAdvancedRef = useRef(null);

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

  const doSearch = () => {
    if (searchText.trim()) navigate(`/search?q=${encodeURIComponent(searchText)}`);
  };

  const onTabKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = activeTab === 'general' ? 'advanced' : 'general';
    setActiveTab(next);
    (next === 'general' ? tabGeneralRef.current : tabAdvancedRef.current)?.focus();
  };

  return (
    <div className="page">
      <div className="home-page">
        <a href="#main-content" className="skip-link">Skip to content</a>

        <button type="button" className="top" onClick={() => navigate("/location", { state: { returnTo: "/" } })}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.58 2 4 5.58 4 10c0 5.25 7 11 7.3 11.2a1 1 0 0 0 1.4 0C13 21 20 15.25 20 10c0-4.42-3.58-8-8-8Z" fill="#28318C"/><circle cx="12" cy="10" r="3.5" fill="white"/></svg>
          <span>{location}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="#101120" strokeWidth="2.5" strokeLinecap="round"/></svg>
        </button>

        <form className="search-row" onSubmit={(e) => { e.preventDefault(); doSearch(); }}>
          <span className="search-icon">🔍</span>
          <input
            id="home-search"
            className="home-search-input"
            type="search"
            placeholder='Describe symptoms, Ex."fever and sore throat"...'
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            autoComplete="off"
          />
          <button type="submit" className="search-btn"><span>✨</span></button>
        </form>

        <main id="main-content" className="home-white-box" tabIndex={-1}>
          <div className="consult-row">
            <button type="button" className="consult-card in-person" onClick={() => navigate("/in-person")}>
              <p>In-Person<br/>Consultation</p>
              <img src="https://i.pravatar.cc/100?img=13" alt="Doctor for in-person consultation" className="consult-img"/>
            </button>
            <button type="button" className="consult-card video" onClick={() => navigate("/consult-doctor")}>
              <p>Video<br/>Consultation</p>
              <img src="https://i.pravatar.cc/100?img=32" alt="Doctor for video consultation" className="consult-img"/>
            </button>
          </div>
          <div className="quick-actions">
            <button type="button" className="quick-item" onClick={() => navigate("/lab-tests")}><div className="quick-content"><div className="quick-icon">🧪</div><p>Book<br/>Lab Tests</p></div></button>
            <button type="button" className="quick-item" onClick={() => navigate("/surgeries")}><div className="quick-content">
              <div className="quick-icon">🩺</div><p>Plan<br/>Surgeries</p></div></button>
            <button type="button" className="quick-item" onClick={() => navigate("/medicines")}><div className="quick-content"><div className="quick-icon">💊</div><p>Order<br/>Medicines</p></div></button>
            <button type="button" className="quick-item" onClick={() => navigate("/subscriptions")}><div className="quick-content"><div className="quick-icon">💙</div><p>Buy<br/>Subscriptions</p></div></button>
          </div>
        </main>

        <PromoCarousel slides={homeSlides} />

        <div className="speciality-section">
          <h2 className="section-title">Find doctors by speciality</h2>
          <div className="speciality-white-box">
            <div className="tabs" onKeyDown={onTabKeyDown}>
              <button type="button" ref={tabGeneralRef} tabIndex={activeTab === 'general' ? 0 : -1} id="tab-general" className={activeTab === 'general' ? 'tab active' : 'tab'} onClick={() => setActiveTab('general')}>General Care</button>
              <button type="button" ref={tabAdvancedRef} tabIndex={activeTab === 'advanced' ? 0 : -1} id="tab-advanced" className={activeTab === 'advanced' ? 'tab active' : 'tab'} onClick={() => setActiveTab('advanced')}>Advanced Care</button>
            </div>
            <div id={`${activeTab}-panel`} className="speciality-grid">
              {doctors[activeTab].map((doc) => (
                <button type="button" key={doc.name} className="speciality-card" onClick={() => navigate(`/consult?spec=${encodeURIComponent(doc.name)}`)}>
                  <img src={doc.img} alt={doc.name} />
                  <p>{doc.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="qa2-head">
          <h2>Free Expert Q&amp;A</h2>
          <button type="button" className="link-btn" onClick={() => navigate("/qa")}>Explore all ›</button>
        </div>

        <div className="qa2-scroll">
          <article className="qa2-card">
            <div className="qa2-top"><span>👥</span><div><b>Community Question</b><p>1d ago</p></div></div>
            <p className="qa2-q">Hi<br/>My child is 2years 9 months old now. His weight is same as one y...</p>
            <b className="qa2-ans">Expert Answered →</b>
            <div className="qa2-foot"><span><span>👁</span> 201 views</span><button type="button" className="qa-share-btn">↗ Share</button></div>
          </article>
          <article className="qa2-card">
            <div className="qa2-top"><span>👥</span><div><b>Community Question</b><p>1d ago</p></div></div>
            <p className="qa2-q">Hi Dr, I'm 62 years old and What screenings or blood tests are recommended?</p>
            <b className="qa2-ans">Expert Answered →</b>
            <div className="qa2-foot"><span><span>👁</span> 124 views</span><button type="button" className="qa-share-btn">↗ Share</button></div>
          </article>
        </div>

        <button type="button" className="query-banner" onClick={() => navigate("/care-ai")}>
          <div className="query-icon"></div>
          <div className="query-text">
            <p className="query-title">Got a health query? <span className="query-free">Free</span></p>
            <p className="query-sub">Ask and get answers from experts for free</p>
          </div>
          <div className="query-arrow">›</div>
        </button>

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