import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CareAI() {
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");
  const [chats, setChats] = useState([
    { from: "ai", text: "Hi Smija! I am CareAI 💙 Tell me your symptom - like fever, headache, cough?" }
  ]);

  const send = () => {
    if (!msg.trim()) return;
    const userMsg = { from: "user", text: msg };
    let reply = "I understand. Please rest, drink water, and if pain increases, please consult a doctor.";
    const lower = msg.toLowerCase();
    if (lower.includes("fever")) reply = "For fever: Rest, drink lots of water. Take Paracetamol if temp > 100°F. If fever > 3 days, see Dr. Sara Thomas (General).";
    if (lower.includes("headache")) reply = "For headache: Rest in dark room, drink water, avoid screen. If severe headache + vomiting, see a doctor immediately.";
    if (lower.includes("cough") || lower.includes("cold")) reply = "For cough/cold: Warm water, honey + tulsi, steam. If cough > 1 week, consult a doctor.";
    if (lower.includes("stomach") || lower.includes("pain")) reply = "For stomach pain: Avoid spicy food, drink warm water. If severe pain, consult a doctor.";
    setChats([...chats, userMsg, { from: "ai", text: reply }]);
    setMsg("");
  };

  return (
    <div style={{ padding: "20px", paddingBottom: "80px" }}>
      <button onClick={() => navigate(-1)}>← Back</button>
      <h2>CareAI - AI Symptom Check 💙</h2>
      <div>
        {chats.map((c, i) => (
          <div key={i} style={{ background: c.from === "ai" ? "#E8F4F8" : "#0B4F6C", color: c.from === "ai" ? "black" : "white", padding: "10px", borderRadius: "10px", margin: "8px 0" }}>
            {c.text}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
        <input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Type symptom... e.g. fever" style={{ flex: 1, padding: "10px", borderRadius: "10px" }} onKeyDown={(e) => e.key === "Enter" && send()} />
        <button onClick={send} style={{ background: "#0B4F6C", color: "white", padding: "10px 15px", border: "none", borderRadius: "10px" }}>Send</button>
      </div>
      <p style={{ fontSize: "12px", color: "gray" }}>CareAI is for guidance only, not a diagnosis. Please see a doctor.</p>
    </div>
  );
}
export default CareAI;
