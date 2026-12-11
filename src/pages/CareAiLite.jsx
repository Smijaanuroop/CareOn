import { useState,useRef,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CareAiLite.css';

const SUGGESTIONS = [
  "I have a sore throat, what should I do?",
  "Find a pediatrician near me",
  "How do I manage migraine pain?",
  "Find a nearby physiotherapy clinic"
];

export default function CareAiLite() {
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
    <div className="care-ai-lite-page">
      <div className="care-ai-lite-header">
        <button onClick={() => navigate(-1)} className="lite-close-btn">✕</button>
        <div className="lite-header-title">
          <div className="lite-careai-avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>✨</div>
          <div>
            <span className="lite-title">Care AI</span>
            <span className="lite-active"><span className="lite-green-dot"></span> Active</span>
          </div>
        </div>
        <button className="lite-history-btn" onClick={() => setShowHistory(true)}>🕒 History</button>
      </div>

      <div className="lite-chat-area">
        <div className="lite-date-pill">{new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
        <div className="lite-ai-msg">
          <p>Hey, ask me any health-related question or concern you have.</p>
          <span className="lite-time">{new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
        </div>
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'lite-user-msg' : 'lite-ai-msg'}>
            <p>{m.text}</p>
          </div>
        ))}
        {messages.length === 0 && (
          <div className="lite-suggestions">
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => sendMessage(s)}>{s}</button>
            ))}
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="lite-input-area">
        
        <div className="lite-input-box">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Enter message"
          />
          <button onClick={() => sendMessage()} className="lite-send-btn">➤</button>
        </div>
        <p className="lite-disclaimer">AI generated, not a substitute to professional medical advice</p>
      </div>

      {showHistory && (
        <div className="lite-history-popup">
          <div className="lite-history-box">
            <div className="lite-history-header">
              <h3>💬 Chat History</h3>
              <button className="lite-close-history-btn" onClick={() => setShowHistory(false)}>✕ Close</button>
            </div>

            <div className="lite-history-list">
              {messages.length === 0 ? (
                <div className="lite-history-empty">No chats yet<br/>Ask Care AI something! ✨</div>
              ) : (
                messages.map((m, i) => (
                  <p key={i}>{m.role === 'user' ? 'You: ' : 'AI: '}{m.text}</p>
                ))
              )}
            </div>

            {messages.length > 0 && (
              <div className="lite-history-footer">
                <button className="lite-share-btn" onClick={() => {
                  const text = messages.map(m => `${m.role === 'user' ? 'Patient: ' : 'Care AI: '}${m.text}`).join('\n');
                  navigator.clipboard.writeText(text);
                  alert('History copied! You can paste it to your doctor on WhatsApp!');
                }}>
                  📤 Share
                </button>

                <button className="lite-clear-btn" onClick={() => { setMessages([]); localStorage.removeItem('careai-history'); }}>
                  🗑️ Clear
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

