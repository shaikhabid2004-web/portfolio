import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Smart Response Engine ────────────────────────────────────────────────────
const getResponse = (msg) => {
  const m = msg.toLowerCase().trim();
  if (/^(hi|hello|hey|howdy|good\s*(morning|evening|night|afternoon)|jarvis)/i.test(m))
    return 'Hello! I am J.A.R.V.I.S, Just A Rather Very Intelligent System. I am Abid Shaikh personal AI assistant. How may I assist you today?';
  if (/(who are you|what are you|your name|introduce)/i.test(m))
    return 'I am J.A.R.V.I.S, Abid Shaikh intelligent AI assistant. I can tell you about Abid skills, projects, and answer any tech question.';
  if (/(who is abid|about abid|tell.*abid)/i.test(m))
    return 'Abid Shaikh is a talented MCA student, Full Stack Developer, and AI Engineer based in India. He builds modern web applications and AI powered solutions with passion.';
  if (/(skill|tech stack|technolog|language|framework)/i.test(m))
    return 'Abid is skilled in React, Node.js, Python, JavaScript, AngularJS, Tailwind CSS, SQL, REST APIs, and Machine Learning. He also uses Git, GitHub, VS Code, and Figma professionally.';
  if (/(project|portfolio|built|created|made)/i.test(m))
    return 'Abid has built impressive projects. Number one: Boansense AI, an AI powered productivity application. Number two: Shirdi Tourism Management System, a full stack tourism platform. Number three: Hotel and Lodging module for the tourism system.';
  if (/(boansense|ai app)/i.test(m))
    return 'Boansense AI is Abid flagship AI project. It is an intelligent application designed to provide smart solutions and boost productivity using cutting edge machine learning techniques.';
  if (/(shirdi|tourism|darshan)/i.test(m))
    return 'The Shirdi Tourism Management System is a comprehensive platform Abid developed. It handles tourist registration, darshan booking, and complete accommodation management.';
  if (/(education|degree|mca|study)/i.test(m))
    return 'Abid is pursuing his Master of Computer Applications degree, combining academic studies with real world freelance projects and personal development work.';
  if (/(hire|contact|available|freelance|job)/i.test(m))
    return 'Abid Shaikh is available for freelance and full time opportunities. You can reach him through the contact section on this portfolio. He loves collaborating on innovative projects.';
  if (/(react|hooks|component|jsx)/i.test(m))
    return 'React is a core skill of Abid. It is a JavaScript library for building interactive user interfaces using reusable components. This entire portfolio is built with React!';
  if (/(javascript|js|es6|async|await)/i.test(m))
    return 'JavaScript is Abid primary programming language. Modern JavaScript uses arrow functions, destructuring, and async await for clean and readable code.';
  if (/(python|machine learning|tensorflow)/i.test(m))
    return 'Python is used by Abid for backend development and AI projects. It excels in machine learning with libraries like TensorFlow and PyTorch.';
  if (/(node|express|backend|server|api)/i.test(m))
    return 'Abid builds robust backend systems using Node.js and Express. He designs RESTful APIs and builds scalable server side solutions for full stack applications.';
  if (/(css|tailwind|design|ui|styling)/i.test(m))
    return 'Abid has strong design skills using CSS and Tailwind. He creates clean, responsive, and visually stunning interfaces that work beautifully on all devices.';
  if (/(career|roadmap|learn|beginner|start coding)/i.test(m))
    return 'To become a developer: start with HTML, CSS, and JavaScript. Learn React. Add Node.js for backend. Build real projects. Use Git. Keep practicing daily. That is exactly the path Abid followed!';
  if (/(what can you do|help|capabilities)/i.test(m))
    return 'I can answer questions about Abid skills, projects, education, and career. I also explain programming concepts and give tech career advice. Just ask me anything!';
  if (/(joke|funny)/i.test(m))
    return 'Why do programmers prefer dark mode? Because light attracts bugs! A classic developer joke.';
  if (/(thank|thanks|great|awesome)/i.test(m))
    return 'You are most welcome! Feel free to ask anything else about Abid or any technology topic.';
  if (/(bye|goodbye|farewell)/i.test(m))
    return 'Goodbye! Thank you for visiting Abid portfolio. Have a wonderful day. J.A.R.V.I.S signing off.';
  if (/(what is ai|artificial intelligence)/i.test(m))
    return 'Artificial Intelligence is the simulation of human intelligence in machines. Abid is passionate about AI and has built AI powered applications including Boansense AI using modern machine learning.';
  if (/(full stack|mern|web development)/i.test(m))
    return 'Full stack development covers both frontend and backend. Abid masters React for user interfaces, Node.js for servers, and SQL for databases, making him a complete full stack developer.';
  return 'Interesting question! I am J.A.R.V.I.S, Abid AI assistant. Ask me about his React skills, his projects Boansense AI and Shirdi Tourism, or career advice for developers!';
};

// ─── Text to Speech ───────────────────────────────────────────────────────────
const speakText = (text, onEnd) => {
  if (!window.speechSynthesis) { onEnd && onEnd(); return; }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.92;
  utter.pitch = 0.82;
  utter.volume = 1;
  const apply = () => {
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v =>
      v.name.includes('Google UK English Male') ||
      v.name.includes('Daniel') ||
      v.name.includes('Male') ||
      v.lang === 'en-GB'
    ) || voices.find(v => v.lang.startsWith('en')) || voices[0];
    if (voice) utter.voice = voice;
    utter.onend = () => onEnd && onEnd();
    utter.onerror = () => onEnd && onEnd();
    window.speechSynthesis.speak(utter);
  };
  if (window.speechSynthesis.getVoices().length > 0) {
    apply();
  } else {
    window.speechSynthesis.onvoiceschanged = apply;
  }
};

// ─── Glowing Orb ─────────────────────────────────────────────────────────────
const JarvisOrb = ({ state, onClick }) => {
  const isL = state === 'listening';
  const isS = state === 'speaking';
  const isT = state === 'thinking';
  const col = isL ? '#ef4444' : isS ? '#22c55e' : '#3b82f6';
  const glow = isL ? 'rgba(239,68,68,0.55)' : isS ? 'rgba(34,197,94,0.55)' : 'rgba(59,130,246,0.45)';

  return (
    <div onClick={onClick} className="relative flex items-center justify-center cursor-pointer select-none" style={{ width: 200, height: 200 }}>
      {[1, 2, 3].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full border"
          style={{ width: 90 + i * 35, height: 90 + i * 35, borderColor: col, opacity: 0.12 }}
          animate={{
            scale: (isL || isS) ? [1, 1.06 + i * 0.02, 1] : 1,
            opacity: (isL || isS) ? [0.12, 0.28, 0.12] : 0.12
          }}
          transition={{ duration: 1.2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
        />
      ))}
      <motion.div
        className="absolute rounded-full"
        style={{ width: 155, height: 155, border: `1.5px solid ${col}`, borderTopColor: 'transparent', borderBottomColor: 'transparent', opacity: 0.4 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{ width: 130, height: 130, border: `1.5px solid ${col}`, borderLeftColor: 'transparent', borderRightColor: 'transparent', opacity: 0.25 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="relative rounded-full flex items-center justify-center"
        style={{
          width: 95, height: 95,
          background: `radial-gradient(circle at 35% 35%, ${col}bb, ${col}33)`,
          boxShadow: `0 0 35px ${glow}, 0 0 65px ${glow}44, inset 0 0 20px ${col}22`
        }}
        animate={{
          scale: isL ? [1, 1.09, 1] : isS ? [1, 1.06, 0.96, 1] : isT ? [1, 0.96, 1] : [1, 1.02, 1],
          boxShadow: (isL || isS)
            ? [`0 0 35px ${glow}`, `0 0 60px ${glow}cc`, `0 0 35px ${glow}`]
            : `0 0 35px ${glow}`
        }}
        transition={{ duration: isS ? 0.55 : 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {(isL || isS || isT) ? (
          <div className="flex gap-1 items-center">
            {[0, 1, 2, 3, 4].map(i => (
              <motion.div
                key={i}
                className="rounded-full bg-white"
                style={{ width: 3 }}
                animate={{ height: isT ? [6, 13, 6] : [4, 18 + i * 4, 4] }}
                transition={{ duration: isT ? 0.75 : 0.38 + i * 0.05, repeat: Infinity, ease: 'easeInOut', delay: i * 0.07 }}
              />
            ))}
          </div>
        ) : (
          <motion.div
            className="w-4 h-4 rounded-full bg-white"
            animate={{ scale: [1, 1.25, 1], opacity: [0.9, 0.55, 0.9] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        )}
      </motion.div>
      <div className="absolute -bottom-8 text-center">
        <span className="text-xs tracking-widest uppercase font-mono" style={{ color: col }}>
          {isL ? 'LISTENING...' : isS ? 'SPEAKING' : isT ? 'THINKING...' : 'TAP TO SPEAK'}
        </span>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const FloatingAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState('idle');
  const [liveText, setLiveText] = useState('');
  const [lastQ, setLastQ] = useState('');
  const [lastA, setLastA] = useState('');
  const [history, setHistory] = useState([]);
  const [showLog, setShowLog] = useState(false);
  const [inputText, setInputText] = useState('');
  const [noSpeech, setNoSpeech] = useState(false);
  const recRef = useRef(null);
  const modeRef = useRef('idle');
  const logRef = useRef(null);

  useEffect(() => { modeRef.current = mode; }, [mode]);
  useEffect(() => { if (history.length > 0) { logRef.current?.scrollIntoView({ behavior: 'smooth' }); } }, [history]);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setNoSpeech(true); return; }
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = 'en-US';

    rec.onresult = (e) => {
      let interim = '', final = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      setLiveText(final || interim);
      if (final) { rec.stop(); respond(final.trim()); }
    };

    rec.onstart = () => { setMode('listening'); setLiveText(''); };
    rec.onend = () => { if (modeRef.current === 'listening') setMode('idle'); };
    rec.onerror = (e) => {
      setMode('idle');
      if (e.error === 'not-allowed') {
        respond('Microphone access was denied. Please allow microphone permission in your browser settings, then try again.', true);
      }
    };

    recRef.current = rec;
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {};
  }, []);

  const respond = useCallback((question, isRaw = false) => {
    if (!question?.trim()) { setMode('idle'); return; }
    setMode('thinking');
    setLastQ(question);
    setTimeout(() => {
      const answer = isRaw ? question : getResponse(question);
      setLastA(answer);
      setHistory(h => [...h, { q: question, a: answer }]);
      setMode('speaking');
      speakText(answer, () => setMode('idle'));
    }, 650);
  }, []);

  const tapOrb = () => {
    if (mode === 'speaking') { window.speechSynthesis.cancel(); setMode('idle'); return; }
    if (mode === 'listening') { recRef.current?.stop(); setMode('idle'); return; }
    if (mode === 'thinking') return;
    window.speechSynthesis.cancel();
    setTimeout(() => {
      try { recRef.current?.start(); }
      catch (e) { console.warn('Mic error:', e); setMode('idle'); }
    }, 120);
  };

  const sendText = () => {
    const q = inputText.trim();
    if (!q || mode === 'thinking') return;
    setInputText('');
    if (mode === 'speaking') window.speechSynthesis.cancel();
    respond(q);
  };

  const chips = ["Who is Abid?", "His skills", "Projects", "React basics", "Career advice", "Tell a joke"];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col items-center"
            style={{ background: 'rgba(2,4,14,0.96)', backdropFilter: 'blur(16px)' }}
          >
            {/* Grid BG */}
            <div className="absolute inset-0 pointer-events-none" style={{
              backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.04) 1px,transparent 1px)',
              backgroundSize: '44px 44px'
            }} />

            {/* Top bar */}
            <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-6 py-4 border-b border-blue-500/10 z-10">
              <div className="flex items-center gap-2.5">
                <motion.div className="w-2 h-2 rounded-full bg-blue-400" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.6, repeat: Infinity }} />
                <span className="text-blue-400 font-mono text-xs tracking-widest uppercase">J.A.R.V.I.S Interface</span>
              </div>
              <span className="font-mono text-xs text-blue-400/40 tracking-widest">
                {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
              </span>
              <button
                onClick={() => { window.speechSynthesis.cancel(); recRef.current?.stop(); setIsOpen(false); }}
                className="text-blue-400/50 hover:text-white transition-colors font-mono text-xs tracking-widest flex items-center gap-1.5"
              >
                CLOSE <span className="text-lg leading-none">×</span>
              </button>
            </div>

            {/* Center */}
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md px-6 gap-8 pb-20 pt-24">
              <JarvisOrb state={mode} onClick={tapOrb} />

              {/* Status display */}
              <div className="w-full text-center min-h-24">
                {mode === 'listening' && liveText && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/60 text-sm font-mono italic">"{liveText}"</motion.p>
                )}
                {mode === 'listening' && !liveText && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.2, repeat: Infinity }} className="text-red-400 text-sm font-mono tracking-widest">
                    Speak now...
                  </motion.p>
                )}
                {mode === 'thinking' && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-blue-400 text-sm font-mono tracking-widest">
                    Processing request...
                  </motion.p>
                )}
                {mode === 'speaking' && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
                    {lastQ && <p className="text-white/35 text-xs font-mono truncate">You: "{lastQ}"</p>}
                    <p className="text-blue-200 text-sm font-sans leading-relaxed">{lastA}</p>
                    <button
                      onClick={() => { window.speechSynthesis.cancel(); setMode('idle'); }}
                      className="text-red-400/60 text-xs font-mono hover:text-red-400 transition-colors mt-1 tracking-wider"
                    >
                      ▐▐ STOP SPEAKING
                    </button>
                  </motion.div>
                )}
                {mode === 'idle' && !lastA && (
                  <p className="text-blue-400/30 text-xs font-mono tracking-widest uppercase">
                    {noSpeech ? 'Voice not available — use text below' : 'Tap the glowing orb to speak'}
                  </p>
                )}
                {mode === 'idle' && lastA && (
                  <p className="text-white/25 text-xs font-mono tracking-wider">Tap orb to speak again or type below</p>
                )}
              </div>

              {/* Text input */}
              <div className="w-full flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendText()}
                  placeholder="Or type your message here..."
                  autoComplete="off"
                  className="flex-1 bg-white/4 border border-blue-500/25 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-blue-400 transition-colors font-mono"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                />
                <button
                  onClick={sendText}
                  disabled={!inputText.trim() || mode === 'thinking'}
                  className="px-4 py-2.5 bg-blue-500/15 text-blue-400 border border-blue-500/25 rounded-xl text-xs font-mono hover:bg-blue-500/25 transition-all disabled:opacity-30 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  SEND
                </button>
              </div>

              {/* Quick chips */}
              <div className="flex gap-2 flex-wrap justify-center">
                {chips.map(c => (
                  <button
                    key={c}
                    onClick={() => respond(c)}
                    disabled={mode === 'thinking'}
                    className="text-xs px-3 py-1.5 rounded-full border border-blue-500/20 text-blue-400/60 hover:bg-blue-500/10 hover:text-blue-300 hover:border-blue-400/40 transition-all font-mono tracking-wide disabled:opacity-30"
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* Log toggle */}
              {history.length > 0 && (
                <button
                  onClick={() => setShowLog(p => !p)}
                  className="text-xs text-blue-400/35 hover:text-blue-400 font-mono tracking-widest transition-colors"
                >
                  {showLog ? '▲ HIDE CONVERSATION' : `▼ CONVERSATION LOG (${history.length})`}
                </button>
              )}

              <AnimatePresence>
                {showLog && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="w-full max-h-48 overflow-y-auto space-y-3 border-t border-blue-500/10 pt-4"
                  >
                    {history.map((item, i) => (
                      <div key={i} className="space-y-1">
                        <p className="text-white/35 text-xs font-mono">▶ {item.q}</p>
                        <p className="text-blue-300/70 text-xs leading-relaxed pl-3 border-l border-blue-500/15">{item.a}</p>
                      </div>
                    ))}
                    <div ref={logRef} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom bar */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-between items-center px-6 py-3 border-t border-blue-500/10">
              <span className="font-mono text-xs text-blue-400/25 tracking-widest">ABID SHAIKH — PORTFOLIO AI</span>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono text-xs text-green-400/50 tracking-widest">ONLINE</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full flex items-center justify-center relative"
        style={{
          background: 'radial-gradient(circle at 35% 35%, rgba(59,130,246,0.46), rgba(29,78,216,0.22))',
          border: '2px solid rgba(59,130,246,0.55)',
          boxShadow: '0 0 22px rgba(59,130,246,0.4), 0 0 44px rgba(59,130,246,0.18)'
        }}
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ border: '1.5px solid rgba(59,130,246,0.25)', borderTopColor: '#3b82f6' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <div className="flex gap-0.5 items-center z-10">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="w-1 rounded-full bg-blue-300"
              animate={{ height: [5, 13, 5] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
            />
          ))}
        </div>
        <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-green-400 border border-black animate-pulse" />
      </motion.button>
    </>
  );
};

export default FloatingAI;
