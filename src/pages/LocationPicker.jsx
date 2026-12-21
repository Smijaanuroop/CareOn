import { useState } from "react";
import { useNavigate, useLocation, useOutletContext } from "react-router-dom";
import "./LocationPicker.css";

const TOP = ["JP Nagar","Whitefield","HSR Layout","Indiranagar","Electronic City","Sarjapur Road","Yelahanka","Rajajinagar","Sarjapur","Koramangala","Malleshwaram","Hebbal"];

export default function LocationPicker() {
  const { location, setLocation } = useOutletContext();
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState([location]);
  const navigate = useNavigate();
  const locState = useLocation();
  const list = q ? TOP.filter(x => x.toLowerCase().includes(q.toLowerCase())) : TOP;

  const pick = (loc) => {
    setLocation(loc);
    localStorage.setItem("location", loc);
    setRecent([loc]);
    navigate(locState.state?.returnTo || "/", { replace: true });
  };

  return (
    <div className="loc-page">
      <div className="loc-top">
        <button type="button" className="close-btn" onClick={() => navigate(locState.state?.returnTo || "/", { replace: true })}>X</button>
        <b>Enter your city or locality</b>
      </div>
      <input className="loc-search" placeholder="Search your location here" value={q} onChange={e=>setQ(e.target.value)} />
      <button type="button" className="loc-blue" onClick={()=>pick("Bangaluru")}>📍 Use current location</button>
      <button type="button" className="loc-blue" onClick={()=>pick("Bangaluru")}>Search in entire Bangaluru</button>
      <div className="loc-sec">Recent Search <button type="button" className="loc-clear" onClick={() => setRecent([])}>CLEAR</button></div>
      {recent.map(r => (
        <button type="button" key={r} className="loc-item" onClick={()=>pick(r)}>
          <b>{r}</b><small>Bangaluru</small>
        </button>
      ))}
      <div className="loc-sec">Top Localities in Bangaluru</div>
      {list.map(l => (
        <button type="button" key={l} className="loc-item" onClick={()=>pick(l)}>
          <b>{l}</b><small>Bangaluru</small>
        </button>
      ))}
    </div>
  );
}