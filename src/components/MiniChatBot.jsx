import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Smart Response Engine — Abid's Real Portfolio Data ────────────────────────
const getBotResponse = (msg) => {
  const m = msg.toLowerCase().trim();

  // ── Greetings ─────────────────────────────────────────────────────────────
  if (/^(hi|hello|hey|howdy|jarvis|good\s*(morning|evening|night|afternoon))/i.test(m))
    return "Hello! I'm Abid Shaikh's portfolio assistant. Ask me about his skills, projects, or how to hire him!";

  // ── About the bot ──────────────────────────────────────────────────────────
  if (/(who are you|what are you|your name|introduce yourself)/i.test(m))
    return "I'm a simple assistant built for Abid Shaikh's portfolio. I answer questions about Abid's skills and projects.";

  // ── About Abid ─────────────────────────────────────────────────────────────
  if (/(who is abid|about abid|tell.*abid|abid shaikh)/i.test(m))
    return "Abid Shaikh is an AI/ML fresher and MCA final-year student at Sanjivani University, based in Kopargaon, near Shirdi, Maharashtra. He is looking for AI/ML Engineer roles and internships.";

  // ── His Skills ─────────────────────────────────────────────────────────────
  if (/(his skill|skill|tech|stack|technolog|language|framework|know|expertise)/i.test(m))
    return `Abid's Technical Skills:

AI/ML: Python, PyTorch, Machine Learning, Computer Vision, TensorFlow/Keras, OpenCV
Backend: Flask, Node.js, REST APIs, SQL
Frontend: React, JavaScript, HTML5, CSS3
Tools: Git & GitHub`;

  // ── His Projects ───────────────────────────────────────────────────────────
  if (/(his project|project|portfolio|built|created|made|work)/i.test(m))
    return `Abid's Projects:

1. BoneSense AI — fracture-screening research prototype (ResNet-18 + CBAM, PyTorch, Flask). 73.77% recall, ROC AUC 0.862 on 432 held-out X-rays. GitHub: github.com/shaikhabid2004-web/Ai-Fracture-Detection

2. Pneumonia Detection from Chest X-Rays — CNN with TensorFlow/Keras and OpenCV.

3. Shirdi Tourism Management System — full-stack platform with darshan booking and queue scheduling.`;

  // ── BoneSense ──────────────────────────────────────────────────────────────
  if (/(bonesense|boansense|fracture)/i.test(m))
    return "BoneSense AI is Abid's MCA final-year project: an educational fracture-screening research prototype using ResNet-18 with CBAM and inter-bone relational attention on 3,941 FracAtlas images, with a Flask dashboard showing heatmaps and ROI. On 432 held-out images: 45/61 fractures flagged, 73.77% recall, ROC AUC 0.862. Not clinically validated.";

  // ── Shirdi Tourism ─────────────────────────────────────────────────────────
  if (/(shirdi|tourism|darshan|pilgrim)/i.test(m))
    return "Shirdi Tourism Management System is a full-stack platform with tourist & pilgrim registration, darshan booking, accommodation management & a smart Queue System using token/time-slot scheduling to minimize wait times. Tech: HTML, CSS, JS, AngularJS, SQL. 🕌";

  // ── Hire Abid ──────────────────────────────────────────────────────────────
  if (/(hire abid|hire me|why hire|recruit|should.*hire|reason.*hire)/i.test(m))
    return `Why Hire Abid? ✅\n\n1. AI-Driven Problem Solving — applies ML & data-driven thinking to complex challenges.\n2. Full Stack Proficiency — React frontends to Node.js/SQL backends.\n3. Strong Academic Foundation — MCA at Sanjivani University (Deep Learning, Cloud, Full Stack).\n4. Flagship Project — BoneSense AI fracture-screening prototype with honest held-out metrics.\n5. Certified — AWS, Python & Data Science certified.\n6. Team Player — experienced in hackathons & collaborative environments.\n\n📬 Reach him via the Contact section!`;

  // ── Education ──────────────────────────────────────────────────────────────
  if (/(education|degree|mca|study|college|university|qualification|sanjivani)/i.test(m))
    return "Abid is pursuing his MCA (Master of Computer Applications) at Sanjivani University, with coursework in Deep Learning, Cloud Computing & Full Stack Development. 🎓";

  // ── Contact / Hire ─────────────────────────────────────────────────────────
  if (/(contact|available|freelance|job|opportunity|reach|email|phone)/i.test(m))
    return "Abid is open to AI/ML Engineer roles and internship opportunities! 📬\n\n📧 shaikhabid2004@gmail.com\n📞 +91 9307325977\n📍 Kopargaon, Near Shirdi, MH\n\nOr use the Contact form at the bottom of this portfolio!";

  // ── Experience ─────────────────────────────────────────────────────────────
  if (/(experience|background|professional|intern)/i.test(m))
    return "Abid has hands-on experience building full-stack web apps & AI-powered solutions. He has built end-to-end projects including BoneSense AI, and has participated in hackathons & team environments. 🛠️";

  // ── Location ───────────────────────────────────────────────────────────────
  if (/(location|country|india|city|based|from|where|kopargaon)/i.test(m))
    return "Abid Shaikh is based in Kopargaon, near Shirdi, Maharashtra, India 🇮🇳. He's available for remote work worldwide.";

  // ── Certifications ─────────────────────────────────────────────────────────
  if (/(certif|aws|python|data science|badge|course)/i.test(m))
    return "Abid holds certifications in AWS, Python & Data Science. He continuously upskills to stay current with the latest frameworks, tools & AI advancements. 📜";

  // ── Goals / Vision ─────────────────────────────────────────────────────────
  if (/(goal|vision|dream|future|ambition|plan)/i.test(m))
    return "Abid's goal is to grow as an AI/ML Engineer and build impactful, intelligent technology solutions that make a real-world difference. 🌍";

  // ── Social / Links ─────────────────────────────────────────────────────────
  if (/(social|linkedin|github|instagram|connect|profile|link)/i.test(m))
    return "GitHub: github.com/shaikhabid2004-web\nLinkedIn: linkedin.com/in/abid-shaikh-7b3729189\nEmail: shaikhabid2004@gmail.com";

  // ── Appreciation ───────────────────────────────────────────────────────────
  if (/(thank|thanks|great|awesome|nice|good|wow|cool)/i.test(m))
    return "You're most welcome! Feel free to ask more about Abid. 😊";

  // ── Goodbye ────────────────────────────────────────────────────────────────
  if (/(bye|goodbye|farewell)/i.test(m))
    return "Goodbye! Thanks for taking the time to learn about Abid. Feel free to reach out via the Contact section! 👋";

  // ── Capabilities ───────────────────────────────────────────────────────────
  if (/(what can you do|help|capabilities|ask)/i.test(m))
    return "I answer questions about Abid Shaikh! Try:\n💬 His Skills\n💬 His Projects\n💬 Hire Abid?\n💬 About Abid\n💬 Education\n💬 Contact Info";

  // ── Default ────────────────────────────────────────────────────────────────
  return "I'm here only to share information about Abid Shaikh. Try asking: 'His Skills', 'His Projects', 'Hire Abid?', or 'Contact Info'. 🙂";
};



// ── Unique Neural Brain SVG Icon ─────────────────────────────────────────────
const BrainBotIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" width={size} height={size}>
    <circle cx="18" cy="18" r="17" stroke="url(#brainGrad)" strokeWidth="1.5" fill="none" />
    <circle cx="18" cy="9"  r="2.5" fill="#22d3ee" />
    <circle cx="9"  cy="16" r="2"   fill="#818cf8" />
    <circle cx="27" cy="16" r="2"   fill="#818cf8" />
    <circle cx="12" cy="26" r="2"   fill="#34d399" />
    <circle cx="24" cy="26" r="2"   fill="#34d399" />
    <circle cx="18" cy="20" r="3"   fill="#a78bfa" />
    <line x1="18" y1="11.5" x2="18" y2="17" stroke="#22d3ee" strokeWidth="1" opacity="0.7" />
    <line x1="18" y1="11.5" x2="9"  y2="16" stroke="#818cf8" strokeWidth="1" opacity="0.6" />
    <line x1="18" y1="11.5" x2="27" y2="16" stroke="#818cf8" strokeWidth="1" opacity="0.6" />
    <line x1="11" y1="17"   x2="17" y2="19" stroke="#818cf8" strokeWidth="1" opacity="0.6" />
    <line x1="25" y1="17"   x2="19" y2="19" stroke="#818cf8" strokeWidth="1" opacity="0.6" />
    <line x1="16" y1="22"   x2="13" y2="24" stroke="#34d399" strokeWidth="1" opacity="0.6" />
    <line x1="20" y1="22"   x2="23" y2="24" stroke="#34d399" strokeWidth="1" opacity="0.6" />
    <defs>
      <linearGradient id="brainGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%"   stopColor="#22d3ee" />
        <stop offset="50%"  stopColor="#818cf8" />
        <stop offset="100%" stopColor="#34d399" />
      </linearGradient>
    </defs>
  </svg>
);

// ── Typing Dots ───────────────────────────────────────────────────────────────
const TypingDots = () => (
  <div style={{ display: 'flex', gap: '4px', alignItems: 'center', padding: '8px 12px' }}>
    {[0, 1, 2].map(i => (
      <motion.span
        key={i}
        style={{ width: 6, height: 6, borderRadius: '50%', background: '#22d3ee', display: 'block' }}
        animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
      />
    ))}
  </div>
);

// ── Quick reply chips ─────────────────────────────────────────────────────────
const QUICK_REPLIES = ['About Abid', 'His Skills', 'His Projects', 'Education', 'Hire Abid?'];

// ── MiniChatBot Component ─────────────────────────────────────────────────────
const MiniChatBot = () => {
  const [isOpen,   setIsOpen]   = useState(false);
  const [messages, setMessages] = useState([
    { id: 0, from: 'bot', text: "Hi! I'm Abid's portfolio assistant. I answer questions about Abid Shaikh. Ask me about his skills, projects, or how to hire him!" }
  ]);
  const [input,    setInput]    = useState('');
  const [typing,   setTyping]   = useState(false);
  const [hasNew,   setHasNew]   = useState(true);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, typing, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setHasNew(false);
      setTimeout(() => inputRef.current?.focus(), 350);
    }
  }, [isOpen]);

  const sendMessage = (text) => {
    const userText = (text || input).trim();
    if (!userText) return;
    setInput('');
    setMessages(prev => [...prev, { id: Date.now(), from: 'user', text: userText }]);
    setTyping(true);
    setTimeout(() => {
      const reply = getBotResponse(userText);
      setMessages(prev => [...prev, { id: Date.now() + 1, from: 'bot', text: reply }]);
      setTyping(false);
    }, 700 + Math.random() * 400);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <>
      {/* ── Chat Panel ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.93 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit  ={{ opacity: 0, y: 16,  scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            style={{
              position: 'fixed',
              bottom: '11.5rem',
              right:  '1.5rem',
              width:  '295px',
              zIndex: 49,
              background:    'rgba(4,9,20,0.95)',
              border:        '1px solid rgba(34,211,238,0.22)',
              borderRadius:  '18px',
              boxShadow:     '0 0 40px rgba(34,211,238,0.12), 0 0 80px rgba(129,140,248,0.07)',
              backdropFilter:'blur(20px)',
              overflow:      'hidden',
            }}
          >
            {/* Header */}
            <div style={{
              background: 'linear-gradient(90deg,rgba(34,211,238,0.1),rgba(129,140,248,0.1))',
              borderBottom:'1px solid rgba(34,211,238,0.12)',
              padding: '10px 14px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:'9px' }}>
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <BrainBotIcon size={26} />
                </motion.div>
                <div>
                  <div style={{ color:'#22d3ee', fontSize:'11px', fontFamily:'monospace', fontWeight:700, letterSpacing:'0.12em' }}>
                    Portfolio Assistant
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:'4px', marginTop:'1px' }}>
                    <motion.span
                      style={{ width:5, height:5, borderRadius:'50%', background:'#34d399', display:'block' }}
                      animate={{ opacity:[1,0.4,1] }}
                      transition={{ duration:1.5, repeat:Infinity }}
                    />
                    <span style={{ color:'rgba(52,211,153,0.7)', fontSize:'9px', fontFamily:'monospace', letterSpacing:'0.08em' }}>
                      ONLINE
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  color:'rgba(255,255,255,0.3)', fontSize:'16px', lineHeight:1,
                  background:'none', border:'none', cursor:'pointer',
                  padding:'3px 6px', borderRadius:'8px', transition:'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color='rgba(255,255,255,0.8)'}
                onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.3)'}
              >✕</button>
            </div>

            {/* Messages */}
            <div style={{
              height: '210px', overflowY: 'auto', padding: '10px 10px 4px',
              display: 'flex', flexDirection: 'column', gap: '7px',
              scrollbarWidth: 'thin', scrollbarColor: 'rgba(34,211,238,0.2) transparent',
            }}>
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity:0, y:8 }}
                  animate={{ opacity:1, y:0 }}
                  transition={{ duration: 0.25 }}
                  style={{ display:'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}
                >
                  {msg.from === 'bot' && (
                    <div style={{
                      width:22, height:22, borderRadius:'50%',
                      background:'linear-gradient(135deg,rgba(34,211,238,0.2),rgba(129,140,248,0.2))',
                      border:'1px solid rgba(34,211,238,0.3)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      flexShrink:0, marginRight:'6px', marginTop:'2px',
                    }}>
                      <BrainBotIcon size={13} />
                    </div>
                  )}
                  <div style={{
                    maxWidth: '78%',
                    padding: '7px 10px',
                    borderRadius: msg.from === 'user'
                      ? '14px 14px 4px 14px'
                      : '4px 14px 14px 14px',
                    background: msg.from === 'user'
                      ? 'linear-gradient(135deg,#3b82f6,#06b6d4)'
                      : 'rgba(255,255,255,0.055)',
                    border: msg.from === 'bot' ? '1px solid rgba(34,211,238,0.1)' : 'none',
                    color: '#fff',
                    fontSize: '11.5px',
                    lineHeight: '1.5',
                    fontFamily: 'system-ui, sans-serif',
                  }}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <div style={{ display:'flex', justifyContent:'flex-start', alignItems:'center', gap:'6px' }}>
                  <div style={{
                    width:22, height:22, borderRadius:'50%',
                    background:'linear-gradient(135deg,rgba(34,211,238,0.2),rgba(129,140,248,0.2))',
                    border:'1px solid rgba(34,211,238,0.3)',
                    display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                  }}>
                    <BrainBotIcon size={13} />
                  </div>
                  <div style={{
                    background:'rgba(255,255,255,0.055)',
                    border:'1px solid rgba(34,211,238,0.1)',
                    borderRadius:'4px 14px 14px 14px',
                  }}>
                    <TypingDots />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick reply chips */}
            <div style={{
              padding: '5px 8px',
              display: 'flex', gap: '4px', flexWrap: 'wrap',
              borderTop: '1px solid rgba(34,211,238,0.08)',
            }}>
              {QUICK_REPLIES.map(qr => (
                <button
                  key={qr}
                  onClick={() => sendMessage(qr)}
                  style={{
                    background:'rgba(34,211,238,0.07)',
                    border:'1px solid rgba(34,211,238,0.18)',
                    borderRadius:'20px',
                    color:'rgba(34,211,238,0.8)',
                    fontSize:'9px', padding:'3px 8px',
                    cursor:'pointer', fontFamily:'monospace',
                    letterSpacing:'0.03em', transition:'all 0.18s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background='rgba(34,211,238,0.18)';
                    e.currentTarget.style.color='#22d3ee';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background='rgba(34,211,238,0.07)';
                    e.currentTarget.style.color='rgba(34,211,238,0.8)';
                  }}
                >{qr}</button>
              ))}
            </div>

            {/* Input row */}
            <div style={{
              padding:'8px 10px', display:'flex', gap:'6px', alignItems:'center',
              borderTop:'1px solid rgba(34,211,238,0.1)',
            }}>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask me anything..."
                style={{
                  flex:1,
                  background:'rgba(255,255,255,0.05)',
                  border:'1px solid rgba(34,211,238,0.2)',
                  borderRadius:'10px', padding:'7px 10px',
                  color:'#fff', fontSize:'11.5px', outline:'none',
                  fontFamily:'system-ui, sans-serif', transition:'border-color 0.2s',
                }}
                onFocus={e => e.target.style.borderColor='rgba(34,211,238,0.5)'}
                onBlur ={e => e.target.style.borderColor='rgba(34,211,238,0.2)'}
              />
              <motion.button
                whileTap={{ scale: 0.88 }}
                onClick={() => sendMessage()}
                style={{
                  width:'32px', height:'32px', borderRadius:'10px',
                  background:'linear-gradient(135deg,#3b82f6,#06b6d4)',
                  border:'none', cursor:'pointer',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'13px', flexShrink:0,
                }}
              >➤</motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Floating Button (above mic at bottom-24 → this at bottom-[6.5rem]) ── */}
      <motion.button
        whileHover={{ scale: 1.12 }}
        whileTap  ={{ scale: 0.88 }}
        onClick={() => setIsOpen(o => !o)}
        style={{
          position: 'fixed',
          bottom: '6.5rem',
          right:  '1.5rem',
          width:  '46px',
          height: '46px',
          borderRadius: '50%',
          background: isOpen
            ? 'linear-gradient(135deg,#3b82f6,#06b6d4)'
            : 'rgba(4,9,20,0.92)',
          border: `2px solid ${isOpen ? 'rgba(34,211,238,0.9)' : 'rgba(34,211,238,0.55)'}`,
          boxShadow: isOpen
            ? '0 0 22px rgba(34,211,238,0.55), 0 0 44px rgba(59,130,246,0.25)'
            : '0 0 14px rgba(34,211,238,0.3)',
          backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 49,
          transition: 'background 0.3s, border-color 0.3s, box-shadow 0.3s',
        }}
      >
        {/* Animated pulse ring when closed */}
        {!isOpen && (
          <motion.div
            style={{
              position:'absolute', inset:'-5px',
              borderRadius:'50%',
              border:'1.5px solid rgba(34,211,238,0.35)',
              pointerEvents: 'none',
            }}
            animate={{ scale:[1,1.28,1], opacity:[0.7,0,0.7] }}
            transition={{ duration:2.2, repeat:Infinity, ease:'easeInOut' }}
          />
        )}

        {/* New message red badge */}
        {hasNew && !isOpen && (
          <motion.div
            initial={{ scale:0 }} animate={{ scale:1 }}
            style={{
              position:'absolute', top:'-3px', right:'-3px',
              width:'13px', height:'13px', borderRadius:'50%',
              background:'#ef4444', border:'2px solid #040914',
              fontSize:'7px', color:'#fff',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontWeight:700,
            }}
          >!</motion.div>
        )}

        {/* Icon toggle */}
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="x"
              initial={{ rotate:-90, opacity:0, scale:0.7 }}
              animate={{ rotate:0,   opacity:1, scale:1   }}
              exit  ={{ rotate: 90, opacity:0, scale:0.7 }}
              transition={{ duration:0.2 }}
              style={{ color:'#fff', fontSize:'15px', lineHeight:1, display:'block' }}
            >✕</motion.span>
          ) : (
            <motion.div
              key="brain"
              initial={{ rotate:90, opacity:0, scale:0.7 }}
              animate={{ rotate:0,  opacity:1, scale:1   }}
              exit  ={{ rotate:-90, opacity:0, scale:0.7 }}
              transition={{ duration:0.2 }}
            >
              <BrainBotIcon size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
};

export default MiniChatBot;
