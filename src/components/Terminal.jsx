import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTerminal } from 'react-icons/fa';

const commands = {
  help: `Available commands:
  - help     : Show this menu
  - about    : Display profile information
  - skills   : List technical skills
  - projects : View portfolio projects
  - contact  : Get contact information
  - clear    : Clear terminal output`,
  about: `PROFILE: Abid Shaikh
ROLE: AI Engineer & Full Stack Developer
EDUCATION: MCA – Sanjivani University (2025–2027)
MISSION: Building intelligent, scalable applications at the intersection of AI and web.`,
  skills: `> HTML5 | CSS3 | JavaScript | React | AngularJS
> Python | Node.js | SQL | C
> TensorFlow | PyTorch | REST APIs | Git`,
  projects: `> PROJECT_01: Pneumonia Detection from Chest X-Ray Images – Deep Learning CNN model for medical diagnostic classification
> PROJECT_02: Boansense AI – Gemini-powered conversational AI platform
> PROJECT_03: Shirdi Tourism Management System – Full-stack pilgrim portal with smart queue management`,
  contact: `Reach out at:
Phone:    +91 9307325977
Email:    shaikhabid2004@gmail.com
LinkedIn: linkedin.com/in/abid-shaikh-7b3729189
Location: Shirdi, Maharashtra`
};

const Terminal = () => {
  const [history, setHistory] = useState([
    { type: 'output', text: 'Portfolio Terminal v1.0 — Type "help" to explore.' },
    { type: 'output', text: 'Welcome, Abid Shaikh | AI Engineer & Full Stack Developer' }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      const cmd = input.trim().toLowerCase();
      const newHistory = [...history, { type: 'input', text: `abid@portfolio:~$ ${cmd}` }];
      
      if (cmd === 'clear') {
        setHistory([]);
      } else if (commands[cmd]) {
        newHistory.push({ type: 'output', text: commands[cmd] });
        setHistory(newHistory);
      } else {
        newHistory.push({ type: 'output', text: `Command not found: ${cmd}` });
        setHistory(newHistory);
      }
      setInput('');
    }
  };

  return (
    <section id="terminal" className="py-20 relative border-t border-[#3B82F6]/20 bg-black/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-mono tracking-widest text-white">
            <span className="text-[#3B82F6]">06.</span> INTERACTIVE TERMINAL
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-lg overflow-hidden border border-gray-700 shadow-2xl"
        >
          {/* Terminal Header */}
          <div className="bg-gray-900 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="mx-auto flex items-center gap-2 text-gray-400 font-mono text-sm">
              <FaTerminal /> bash — abid@portfolio
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-4 h-80 overflow-y-auto font-mono text-sm sm:text-base bg-black/80" onClick={() => document.getElementById('term-input').focus()}>
            {history.map((line, idx) => (
              <div key={idx} className={`mb-2 whitespace-pre-line ${line.type === 'input' ? 'text-white' : 'text-[#3B82F6]'}`}>
                {line.text}
              </div>
            ))}
            
            <div className="flex items-center text-white">
              <span className="mr-2 text-[#6366F1]">abid@portfolio:~$</span>
              <input
                id="term-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                className="flex-1 bg-transparent border-none outline-none text-white focus:ring-0 p-0 m-0"
                autoComplete="off"
                spellCheck="false"
              />
            </div>
            <div ref={bottomRef} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Terminal;
