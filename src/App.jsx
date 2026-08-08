import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import BootSequence from './components/BootSequence';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';

import CyberDashboard from './components/CyberDashboard';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Recruiter from './components/Recruiter';
import Terminal from './components/Terminal';
import Contact from './components/Contact';
import FloatingAI from './components/FloatingAI';
import MiniChatBot from './components/MiniChatBot';
import Footer from './components/Footer';
import CyberCore from './components/CyberCore';

function App() {
  const [booting, setBooting] = useState(true);

  // Fallback in case boot sequence gets stuck
  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top when boot sequence completes
  useEffect(() => {
    if (!booting) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [booting]);

  return (
    <>
      <AnimatePresence>
        {booting && (
          <motion.div
            key="boot"
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 z-50"
          >
            <BootSequence onComplete={() => setBooting(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {!booting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative"
        >
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <CyberCore />

            <CyberDashboard />
            <Projects />
            <Certifications />
            <Terminal />
            <Recruiter />
            <Contact />
          </main>
          <Footer />
          <FloatingAI />
          <MiniChatBot />
        </motion.div>
      )}
    </>
  );
}

export default App;
