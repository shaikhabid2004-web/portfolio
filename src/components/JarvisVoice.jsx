import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMicrophone, FaTimes } from 'react-icons/fa';

// ─── Smart Response Engine (no API needed) ───────────────────────────────────
const getJarvisResponse = (msg) => {
  const m = msg.toLowerCase().trim();
  if (/^(hi|hello|hey|howdy|good\s*(morning|evening|night|afternoon)|jarvis)/i.test(m))
    return 'Hello! I am J.A.R.V.I.S, online and fully operational. I am Abid Shaikh personal AI assistant. How may I assist you today?';
  if (/(who are you|what are you|your name|introduce)/i.test(m))
    return 'I am J.A.R.V.I.S — Just A Rather Very Intelligent System. Abid Shaikh personal voice assistant, built to answer your questions.';
  if (/(who is abid|about abid|tell.*abid)/i.test(m))
    return 'Abid Shaikh is a talented MCA student, Full Stack Developer, and AI Engineer based in India. He specializes in React, Node.js, Python, and Machine Learning.';
  if (/(skill|tech stack|technolog|language|framework)/i.test(m))
    return 'Abid is skilled in React, Node.js, Python, JavaScript, Tailwind CSS, SQL, REST APIs, and Machine Learning. He also uses Git, GitHub, and VS Code.';
  if (/(project|portfolio|built|created|made)/i.test(m))
    return 'Abid has built Boansense AI, an AI powered productivity application, and the Shirdi Tourism Management System, a complete full stack tourism platform with booking and registration.';
  if (/(boansense|ai app)/i.test(m))
    return 'Boansense AI is Abid flagship AI project. It is an intelligent application that provides smart solutions and boosts productivity using machine learning.';
  if (/(shirdi|tourism|darshan)/i.test(m))
    return 'The Shirdi Tourism Management System is a full stack platform covering tourist registration, darshan booking, and accommodation management.';
  if (/(education|degree|mca|study)/i.test(m))
    return 'Abid is pursuing his Master of Computer Applications degree, combining academic studies with real world projects.';
  if (/(hire|contact|available|freelance|job)/i.test(m))
    return 'Abid Shaikh is available for freelance and full time opportunities. Reach him through the contact section on this portfolio.';
  if (/(react|hooks|component)/i.test(m))
    return 'React is one of Abid core skills. It is used for building interactive user interfaces. This entire portfolio is built with React.';
  if (/(javascript|python|node)/i.test(m))
    return 'Abid works extensively with JavaScript for frontend, Node.js for backend, and Python for AI and machine learning projects.';
  if (/(career|roadmap|learn|start coding)/i.test(m))
    return 'To become a developer: start with HTML, CSS, and JavaScript. Learn React. Add Node.js. Build real projects. Use Git. Keep practicing daily.';
  if (/(joke|funny)/i.test(m))
    return 'Why do programmers prefer dark mode? Because light attracts bugs. A classic in the developer world.';
  if (/(thank|thanks|great|awesome)/i.test(m))
    return 'You are most welcome. It is my pleasure to assist you.';
  if (/(bye|goodbye|farewell|close)/i.test(m))
    return 'Goodbye. Thank you for visiting Abid portfolio. J.A.R.V.I.S signing off.';
  if (/(what can you do|help|capabilities)/i.test(m))
    return 'I can answer questions about Abid skills, projects, education, and career. I also answer general programming and tech questions. Just speak to me.';
  if (/(time|date|today)/i.test(m))
    return 'The current time is ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + '.';
  if (/(weather)/i.test(m))
    return 'I do not have real time weather access. But I am happy to answer questions about Abid or programming topics.';
  return 'Interesting question. I am J.A.R.V.I.S, Abid AI voice assistant. Ask me about his skills, projects, or any programming topic and I will respond.';
};

// ─── Text to Speech ──────────────────────────────────────────────────────────
const speakOut = (text, onStart, onEnd) => {
  if (!window.speechSynthesis) { onEnd && onEnd(); return; }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 1.0;
  utter.pitch = 0.85;
  utter.volume = 1;

  const applyAndSpeak = () => {
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v =>
      v.name.includes('Google UK English Male') ||
      v.name.includes('Daniel') ||
      v.name.includes('Male') ||
      v.lang === 'en-GB'
    ) || voices.find(v => v.lang.startsWith('en')) || voices[0];
    if (voice) utter.voice = voice;
    utter.onstart = () => onStart && onStart();
    utter.onend = () => onEnd && onEnd();
    utter.onerror = () => onEnd && onEnd();
    window.speechSynthesis.speak(utter);
  };

  if (window.speechSynthesis.getVoices().length > 0) {
    applyAndSpeak();
  } else {
    window.speechSynthesis.onvoiceschanged = applyAndSpeak;
  }
};

// ─── JarvisVoice Component ───────────────────────────────────────────────────
const JarvisVoice = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [jarvisReply, setJarvisReply] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Warm up voices
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {};

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;

    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = 'en-US';

    rec.onresult = (event) => {
      let current = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        current += event.results[i][0].transcript;
      }
      setTranscript(current);
      if (event.results[event.resultIndex]?.isFinal) {
        rec.stop();
        handleQuery(current.trim());
      }
    };

    rec.onstart = () => { setIsListening(true); setTranscript(''); };
    rec.onend = () => setIsListening(false);
    rec.onerror = (e) => {
      setIsListening(false);
      if (e.error === 'not-allowed') {
        setJarvisReply('Microphone permission denied. Please allow microphone access in your browser.');
        setIsThinking(false);
      }
    };

    recognitionRef.current = rec;
  }, []);

  const handleQuery = (query) => {
    if (!query.trim()) return;
    setIsThinking(true);
    setJarvisReply('');
    setTimeout(() => {
      const reply = getJarvisResponse(query);
      setJarvisReply(reply);
      setIsThinking(false);
      speakOut(
        reply,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    }, 600);
  };

  const startListening = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setTranscript('');
    setJarvisReply('');
    setIsThinking(false);
    setTimeout(() => {
      try { recognitionRef.current?.start(); }
      catch (e) { console.warn('Mic start error:', e); }
    }, 100);
  };

  const openJarvis = () => {
    setIsOpen(true);
    setTranscript('');
    setJarvisReply('');
    setIsThinking(false);
    setTimeout(startListening, 600);
  };

  const closeJarvis = () => {
    setIsOpen(false);
    setIsListening(false);
    setIsSpeaking(false);
    setIsThinking(false);
    recognitionRef.current?.stop();
    window.speechSynthesis.cancel();
  };

  const statusLabel = isListening ? 'LISTENING...' : isSpeaking ? 'SPEAKING...' : isThinking ? 'THINKING...' : 'TAP TO SPEAK';

  return (
    <>
      {/* Floating Mic Button */}
      <motion.button
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        onClick={openJarvis}
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full flex items-center justify-center z-40 overflow-hidden"
        style={{
          background: 'rgba(0,0,0,0.85)',
          border: '2px solid rgba(34,211,238,0.7)',
          boxShadow: '0 0 20px rgba(34,211,238,0.5), 0 0 40px rgba(34,211,238,0.2)',
          backdropFilter: 'blur(8px)'
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.3), rgba(34,211,238,0.3))' }}
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <FaMicrophone size={20} className="relative z-10 text-cyan-400" />
      </motion.button>

      {/* Full Screen JARVIS Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-between py-16 px-6"
            style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(24px)' }}
          >
            {/* Grid overlay */}
            <div className="absolute inset-0 pointer-events-none" style={{
              backgroundImage: 'linear-gradient(rgba(34,211,238,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,0.03) 1px,transparent 1px)',
              backgroundSize: '50px 50px'
            }} />

            {/* Close */}
            <button
              onClick={closeJarvis}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors p-2 z-10"
            >
              <FaTimes size={28} />
            </button>

            {/* Top label */}
            <div className="flex items-center gap-3 z-10">
              <motion.div
                className="w-2 h-2 rounded-full bg-cyan-400"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-cyan-400 font-mono text-xs tracking-[0.25em] uppercase">J.A.R.V.I.S Voice Interface</span>
              <motion.div
                className="w-2 h-2 rounded-full bg-cyan-400"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              />
            </div>

            {/* Text display */}
            <div className="w-full max-w-2xl flex flex-col items-center justify-center flex-1 space-y-8 text-center z-10">
              <AnimatePresence mode="wait">
                {isListening && !transcript && (
                  <motion.p
                    key="prompt"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="text-white/50 text-xl font-mono tracking-widest"
                  >
                    Speak now...
                  </motion.p>
                )}

                {transcript && !jarvisReply && !isThinking && (
                  <motion.p
                    key="transcript"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-3xl md:text-5xl font-light text-white tracking-wide leading-tight"
                  >
                    "{transcript}"
                  </motion.p>
                )}

                {isThinking && (
                  <motion.div
                    key="thinking"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-2 items-center"
                  >
                    {[0, 1, 2, 3, 4].map(i => (
                      <motion.div
                        key={i}
                        className="w-2 rounded-full bg-cyan-400"
                        animate={{ height: [8, 30, 8] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
                      />
                    ))}
                  </motion.div>
                )}

                {jarvisReply && (
                  <motion.div
                    key="reply"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <p className="text-cyan-400 font-mono text-sm tracking-[0.2em] uppercase">J.A.R.V.I.S</p>
                    <p className="text-2xl md:text-4xl font-light text-white leading-relaxed">
                      {jarvisReply}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Glowing Orb — tap to speak */}
            <div
              className="relative w-56 h-56 flex items-center justify-center cursor-pointer z-10"
              onClick={startListening}
            >
              {/* Blur blobs */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                  className="absolute w-36 h-36 rounded-full"
                  style={{ background: 'rgba(99,102,241,0.5)', filter: 'blur(40px)' }}
                  animate={{
                    scale: isListening ? [1, 1.5, 1] : isSpeaking ? [1, 1.25, 1] : [1, 1.05, 1],
                    opacity: isListening ? [0.5, 0.9, 0.5] : isSpeaking ? [0.6, 0.9, 0.6] : [0.3, 0.4, 0.3]
                  }}
                  transition={{ duration: isListening ? 1.2 : 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute w-44 h-44 rounded-full"
                  style={{ background: 'rgba(34,211,238,0.4)', filter: 'blur(50px)' }}
                  animate={{
                    scale: isListening ? [1.2, 0.8, 1.2] : isSpeaking ? [0.9, 1.3, 0.9] : [1, 1.03, 1],
                    opacity: isListening ? [0.7, 0.4, 0.7] : isSpeaking ? [0.5, 0.8, 0.5] : [0.2, 0.3, 0.2]
                  }}
                  transition={{ duration: isListening ? 1.0 : 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute w-28 h-28 rounded-full"
                  style={{ background: 'rgba(139,92,246,0.5)', filter: 'blur(35px)' }}
                  animate={{
                    scale: isListening ? [0.9, 1.4, 0.9] : isSpeaking ? [1, 1.4, 1] : [1, 1.04, 1],
                    opacity: isListening ? [0.9, 0.5, 0.9] : isSpeaking ? [0.7, 1.0, 0.7] : [0.35, 0.5, 0.35]
                  }}
                  transition={{ duration: isListening ? 0.8 : 1.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>

              {/* Outer ring */}
              <motion.div
                className="absolute w-48 h-48 rounded-full border"
                style={{ borderColor: 'rgba(34,211,238,0.3)' }}
                animate={{ scale: isListening ? [1, 1.1, 1] : 1, opacity: isListening ? [0.3, 0.7, 0.3] : 0.3 }}
                transition={{ duration: 1, repeat: Infinity }}
              />

              {/* Center icon + label */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <FaMicrophone
                  size={32}
                  className={`transition-colors duration-300 ${isListening ? 'text-red-400' : isSpeaking ? 'text-green-400' : 'text-white/60'}`}
                />
                <span className="text-white/50 text-xs tracking-[0.22em] font-mono uppercase mt-1">
                  {statusLabel}
                </span>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="flex items-center gap-2 z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-xs text-green-400/50 tracking-widest">ONLINE — ABID SHAIKH PORTFOLIO AI</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default JarvisVoice;
