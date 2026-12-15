import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./LocationPicker.css";

const TOP = ["JP Nagar","Whitefield","HSR Layout","Indiranagar","Electronic City","Sarjapur Road","Yelahanka","Rajajinagar","Sarjapur","Koramangala","Malleshwaram","Hebbal"];

export default function LocationPicker({ location, setLocation }) {
  const [q, setQ] = useState("");
  const locState = useLocation();
  const list = q ? TOP.filter(x => x.toLowerCase().includes(q.toLowerCase())) : TOP;
  const pick = (loc) => { setLocation(loc); localStorage.setItem("location", loc); const goTo = locState.state?.returnTo || "/"; setTimeout(() => { window.location.href = goTo; }, 50); };
  return (
    <div className="loc-page">
      <div className="loc-top"><span onClick={()=>{ window.location.href = locState.state?.returnTo || "/"; }}>X</span><b>Enter your city or locality</b></div>
      <input className="loc-search" placeholder="Search your location here" value={q} onChange={e=>setQ(e.target.value)} />
      <p className="loc-blue" onClick={()=>pick("Bangalore")}>📍 Use current location</p>
      <p className="loc-blue" onClick={()=>pick("Bangalore")}>Search in entire Bangalore</p>
      <div className="loc-sec">Recent Search <span>CLEAR</span></div>
      <div className="loc-item" onClick={()=>pick(location)}><b>{location}</b><small>Bangalore</small></div>
      <div className="loc-sec">Top Localities in Bangalore</div>
      {list.map(l => <div key={l} className="loc-item" onClick={()=>pick(l)}>{l}</div>)}
    </div>
  );
}