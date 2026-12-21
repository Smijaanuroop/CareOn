import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './CareAiLite.css';

const SUGGESTIONS = [
  "I have a sore throat, what should I do?",
  "Find a pediatrician near me",
  "How do I manage migraine pain?",
  "Find a nearby physiotherapy clinic"
];

const MOCK_REPLIES = [
  {
    keywords: ['throat', 'cough', 'cold', 'fever'],
    reply:
      "For a sore throat, warm saltwater gargles, hydration, and rest can help. If you have high fever, trouble swallowing, or symptoms lasting over 3–4 days, consider booking an ENT or General Physician visit."
  },
  {
    keywords: ['pediatrician', 'child', 'baby', 'kid'],
    reply:
      "For child-specific concerns, check the Pediatrics category under Find Doctors. If your child has rapid breathing, persistent vomiting, or high fever, seek urgent medical care."
  },
  {
    keywords: ['migraine', 'headache'],
    reply:
      "Migraines often improve in a quiet, dark room with hydration and prescribed medication. Track triggers like sleep loss or screen strain, and consult a Neurologist if attacks become frequent."
  },
  {
    keywords: ['physiotherapy', 'physio', 'back', 'joint', 'bone', 'neck'],
    reply:
      "A Physiotherapist or Orthopedist can assess posture, mobility, and strain safely. Avoid aggressive stretching if there is sharp pain or swelling."
  },
  {
    keywords: ['mouth', 'tooth', 'gum', 'dental'],
    reply:
      "Oral or gum discomfort is best evaluated by a Dentist. Rinse gently with warm water and avoid very hot or sugary foods until checked."
  },
  {
    keywords: ['nose', 'sinus', 'allergy', 'sneez'],
    reply:
      "Nasal congestion or sinus pressure can sometimes be linked to allergies or viral irritation. Saline sprays may offer relief; see an ENT specialist if pain or discharge persists."
  }
];

function getMockReply(prompt) {
  const q = prompt.toLowerCase();
  const matched = MOCK_REPLIES.find(item =>
    item.keywords.some(kw => q.includes(kw))
  );
  return (
    matched?.reply ||
    "Thanks for sharing that. I can help you narrow down the right speciality (like General Physician, ENT, or Dermatology) — share how long this has lasted and any other symptoms."
  );
}

export default function CareAiLite() {
  const navigate = useNavigate();
  const [showHistory, setShowHistory] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('careai-history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const chatEndRef = useRef(null);
  const clearedMessagesRef = useRef(null);
  const streamTimerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('careai-history', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    chatEndRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }, [messages, isStreaming]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) {
        clearInterval(streamTimerRef.current);
      }
    };
  }, []);

  const stopStreaming = () => {
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsStreaming(false);
  };

  const sendMessage = (text) => {
    if (isStreaming) return;

    const msg = typeof text === 'string' ? text : input;
    if (!msg.trim()) return;

    const fullReply = getMockReply(msg);
    const words = fullReply.split(' ');

    setMessages(prev => [
      ...prev,
      { role: 'user', text: msg },
      { role: 'ai', text: '' }
    ]);
    setInput("");
    setIsStreaming(true);

    let index = 0;
    streamTimerRef.current = setInterval(() => {
      index += 1;
      const partial = words.slice(0, index).join(' ');

      setMessages(prev => {
        const updated = [...prev];
        const lastIdx = updated.length - 1;
        if (lastIdx >= 0 && updated[lastIdx].role === 'ai') {
          updated[lastIdx] = { ...updated[lastIdx], text: partial };
        }
        return updated;
      });

      if (index >= words.length) {
        stopStreaming();
      }
    }, 55);
  };

  const handleShare = async () => {
    const text = messages
      .map(m => `${m.role === 'user' ? 'Patient: ' : 'Care AI: '}${m.text}`)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      toast.success('History copied! Paste it to your doctor on WhatsApp.');
    } catch {
      toast.error('Could not copy history automatically.');
    }
  };

  const handleClear = () => {
    if (messages.length === 0) return;

    stopStreaming();
    const previousMessages = messages;
    clearedMessagesRef.current = previousMessages;

    setMessages([]);
    localStorage.removeItem('careai-history');

    toast.info(
      ({ closeToast }) => (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            width: '100%',
          }}
        >
          <span style={{ lineHeight: 1.3 }}>Chat history cleared</span>
          <button
            type="button"
            onClick={() => {
              const restore = clearedMessagesRef.current;
              if (restore) {
                setMessages(restore);
                localStorage.setItem('careai-history', JSON.stringify(restore));
                clearedMessagesRef.current = null;
              }
              closeToast();
            }}
            style={{
              background: '#25328B',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              padding: '5px 12px',
              cursor: 'pointer',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            Undo
          </button>
        </div>
      ),
      { autoClose: 5000 }
    );
  };

  return (
    <div className="care-ai-lite-page">
      <div className="care-ai-lite-header">
        <button type="button" onClick={() => navigate(-1)} className="close-btn">✕</button>
        <div className="lite-header-title">
          <div
            className="lite-careai-avatar"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}
          >
            ✨
          </div>
          <div>
            <span className="lite-title">Care AI</span>
            <span className="lite-active">
              <span className="lite-green-dot"></span> {isStreaming ? 'Typing...' : 'Active'}
            </span>
          </div>
        </div>
        <button type="button" className="lite-history-btn" onClick={() => setShowHistory(true)}>
          🕒 History
        </button>
      </div>

      <div className="lite-chat-area">
        <div className="lite-date-pill">
          {new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}
        </div>
        <div className="lite-ai-msg">
          <p>Hey, ask me any health-related question or concern you have.</p>
          <span className="lite-time">
            {new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
          </span>
        </div>

        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'lite-user-msg' : 'lite-ai-msg'}>
            <p>{m.text || (isStreaming && i === messages.length - 1 ? 'Thinking...' : '')}</p>
          </div>
        ))}

        {messages.length === 0 && (
          <div className="lite-suggestions">
            {SUGGESTIONS.map(s => (
              <button type="button" key={s} onClick={() => sendMessage(s)}>{s}</button>
            ))}
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="lite-input-area">
        <div className="lite-input-box">
          <label htmlFor="careai-input" className="sr-only">Type your message to Care AI</label>
          <input
            id="careai-input"
            value={input}
            disabled={isStreaming}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder={isStreaming ? 'Care AI is responding...' : 'Enter message'}
          />
          {isStreaming ? (
            <button
              type="button"
              onClick={stopStreaming}
              className="lite-send-btn"
            >
              ■
            </button>
          ) : (
            <button
              type="button"
              onClick={() => sendMessage()}
              className="lite-send-btn"
            >
              ➤
            </button>
          )}
        </div>
        <p className="lite-disclaimer">
          AI generated, not a substitute to professional medical advice
        </p>
      </div>

      {showHistory && (
        <div className="lite-history-popup">
          <div className="lite-history-box">
            <div className="lite-history-header">
              <h3>💬 Chat History</h3>
              <button type="button" className="lite-close-history-btn" onClick={() => setShowHistory(false)}>
                ✕ Close
              </button>
            </div>

            <div className="lite-history-list">
              {messages.length === 0 ? (
                <div className="lite-history-empty">
                  No chats yet<br />Ask Care AI something! ✨
                </div>
              ) : (
                messages.map((m, i) => (
                  <p key={i}>
                    {m.role === 'user' ? 'You: ' : 'AI: '}{m.text}
                  </p>
                ))
              )}
            </div>

            {messages.length > 0 && (
              <div className="lite-history-footer">
                <button type="button" className="lite-share-btn" onClick={handleShare}>
                  📤 Share
                </button>

                <button
                  type="button"
                  className="lite-clear-btn"
                  onClick={handleClear}
                >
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