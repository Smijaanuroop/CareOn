import { useState,useRef,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CareAI.css';

const SUGGESTIONS = [
  "I have a sore throat, what should I do?",
  "Find a pediatrician near me",
  "How do I manage migraine pain?",
  "Find a nearby physiotherapy clinic"
];

export default function CareAI() {
  const navigate = useNavigate();
  const [showHistory, setShowHistory] = useState(false);
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('careai-history');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('careai-history', JSON.stringify(messages));
  }, [messages]);
  useEffect(() => {
  chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
}, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: "Got it! I'm checking that for you..." }]);
    }, 800);
  };

  return (
    <div className="care-ai-page">
      <div className="care-ai-header">
        <button onClick={() => navigate(-1)} className="close-btn">✕</button>
        <div className="header-title">
          <div className="careai-avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>✨</div>
          <div>
            <span className="title">Care AI</span>
            <span className="active"><span className="green-dot"></span> Active</span>
          </div>
        </div>
        <button className="history-btn" onClick={() => setShowHistory(true)}>🕒 History</button>
      </div>

      <div className="chat-area">
        <div className="date-pill">{new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
        <div className="ai-msg">
          <p>Hey, ask me any health-related question or concern you have.</p>
          <span className="time">{new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
        </div>
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'user-msg' : 'ai-msg'}>
            <p>{m.text}</p>
          </div>
        ))}
        {messages.length === 0 && (
          <div className="suggestions">
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => sendMessage(s)}>{s}</button>
            ))}
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="input-area">
        <div className="input-box">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Enter message"
          />
          <button onClick={() => sendMessage()} className="send-btn">➤</button>
        </div>
        <p className="disclaimer">AI generated, not a substitute to professional medical advice</p>
      </div>

      {showHistory && (
        <div className="history-popup">
          <div className="history-box">
            <div className="history-header">
              <h3>Chat History</h3>
              <button className="close-history-btn" onClick={() => setShowHistory(false)}>✕ Close</button>
            </div>
            {messages.length === 0 ? (
              <p>No chats yet</p>
            ) : (
              messages.map((m, i) => (
                <p key={i}>{m.role === 'user' ? 'You: ' : 'AI: '}{m.text}</p>
              ))
            )}

          
{messages.length > 0 && (
  <>
    <button onClick={() => {
      const text = messages.map(m => `${m.role === 'user' ? 'Patient: ' : 'Care AI: '}${m.text}`).join('\n');
      navigator.clipboard.writeText(text);
      alert('History copied! You can paste it to your doctor on WhatsApp!');
    }}>
      📤 Share with Doctor
    </button>

   <button onClick={() => { setMessages([]); localStorage.removeItem('careai-history'); }}>
  Clear History
</button>
  </>
)}
                 
          </div>
        </div>
      )}
    </div>
  );
}