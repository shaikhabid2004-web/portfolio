import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const messages = [
  "Initializing Portfolio Environment...",
  "Loading Profile Data...",
  "Establishing Secure Connection...",
  "Compiling Project Repository...",
  "Rendering Experience Timeline...",
  "Welcome to Abid Shaikh's Portfolio"
];

const BootSequence = ({ onComplete }) => {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (currentMessage < messages.length) {
      const timer = setTimeout(() => {
        setCurrentMessage(prev => prev + 1);
        setProgress(prev => Math.min(prev + (100 / messages.length), 100));
      }, Math.random() * 500 + 400); // Random delay between 400-900ms
      return () => clearTimeout(timer);
    } else {
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 800);
      return () => clearTimeout(completeTimer);
    }
  }, [currentMessage, onComplete]);

  return (
    <div className="fixed inset-0 bg-[#050505] flex flex-col items-center justify-center z-50 font-sans text-[#3B82F6]">
      <div className="w-full max-w-md p-8 bg-black/50 border border-[#3B82F6]/30 rounded-lg shadow-[0_0_15px_rgba(0,255,65,0.2)]">
        <h1 className="text-2xl font-bold mb-6 text-center tracking-widest uppercase">
          A.SHAIKH <span className="text-[#6366F1]">Portfolio</span>
        </h1>
        
        <div className="space-y-2 mb-6 h-48 overflow-hidden">
          {messages.slice(0, currentMessage).map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm sm:text-base opacity-80"
            >
              <span className="text-[#6366F1] mr-2">&gt;</span>
              {msg}
            </motion.div>
          ))}
          {currentMessage < messages.length && (
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="text-sm sm:text-base"
            >
              <span className="text-[#6366F1] mr-2">&gt;</span>
              <span className="w-2 h-4 bg-[#3B82F6] inline-block animate-pulse"></span>
            </motion.div>
          )}
        </div>

        <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden mt-4">
          <motion.div
            className="h-full bg-[#3B82F6] shadow-lg"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        <div className="text-right mt-2 text-xs opacity-70">
          {Math.floor(progress)}%
        </div>
      </div>
    </div>
  );
};

export default BootSequence;
