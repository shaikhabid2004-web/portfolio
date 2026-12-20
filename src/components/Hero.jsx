import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FaDownload, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      
      {/* Background Grid */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDM5LjVMMCAwbDM5LjUgMCIgc3Ryb2tlPSJyZ2JhKDAsIDI1NSwgNjUsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#6366F1]/30 bg-[#6366F1]/10 text-[#6366F1] font-sans text-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#6366F1] animate-pulse"></span>
            AVAILABLE FOR OPPORTUNITIES
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold mb-4 font-sans tracking-tight"
          >
            ABID <span className="text-[#3B82F6] drop-shadow-lg">SHAIKH</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-300 font-sans mb-8 h-8 md:h-10"
          >
            <span>&gt; </span>
            <Typewriter
              words={['AI/ML Engineer (Fresher)', 'Computer Vision Developer', 'MCA Final-Year Student', 'Python & PyTorch Developer']}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="text-gray-400 max-w-lg mb-10 text-lg leading-relaxed mx-auto md:mx-0"
          >
            AI/ML fresher and MCA final-year student at Sanjivani University. I built BoneSense AI, a fracture-screening research prototype (ResNet-18 + CBAM attention, PyTorch, Flask) evaluated on 432 held-out X-rays — 73.77% recall, ROC AUC 0.862. I am looking for AI/ML Engineer and internship opportunities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="flex flex-wrap gap-4 justify-center md:justify-start"
          >
            <a href="#projects" className="px-6 py-3 bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6] rounded hover:bg-[#3B82F6] hover:text-black transition-all duration-300 font-sans font-bold flex items-center gap-2 shadow-lg">
              View Projects
            </a>
            <a href="https://drive.google.com/file/d/1ddUG8xGbtgJoTrpDmNruzWmuYxIAKqeJ/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="px-6 py-3 glass text-white hover:border-[#6366F1] hover:text-[#6366F1] transition-all duration-300 font-sans flex items-center gap-2 rounded">
              <FaDownload /> Resume
            </a>
            <a href="#contact" className="px-6 py-3 glass text-white hover:border-[#14B8A6] hover:text-[#14B8A6] transition-all duration-300 font-sans flex items-center gap-2 rounded">
              <FaEnvelope /> Contact Me
            </a>
            <a href="https://github.com/shaikhabid2004-web" target="_blank" rel="noopener noreferrer" className="px-6 py-3 glass text-white hover:border-[#3B82F6] hover:text-[#3B82F6] transition-all duration-300 font-sans flex items-center gap-2 rounded">
              <FaGithub /> GitHub
            </a>
            <a href="https://linkedin.com/in/abid-shaikh-7b3729189" target="_blank" rel="noopener noreferrer" className="px-6 py-3 glass text-white hover:border-[#6366F1] hover:text-[#6366F1] transition-all duration-300 font-sans flex items-center gap-2 rounded">
              <FaLinkedin /> LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Visual / Radar element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex-1 hidden md:flex justify-center relative"
        >
          <div className="relative w-80 h-80 rounded-full border border-[#3B82F6]/30 flex items-center justify-center">
            <div className="absolute w-full h-full rounded-full border border-[#3B82F6]/10 animate-pulse" style={{ animationDuration: '3s' }}></div>
            <div className="w-64 h-64 rounded-full border border-[#3B82F6]/40 flex items-center justify-center">
               <div className="w-48 h-48 rounded-full border border-[#3B82F6]/60 flex items-center justify-center relative overflow-hidden">
                 {/* Radar sweep */}
                 <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-gradient-to-tr from-[#3B82F6]/40 to-transparent origin-bottom-left animate-spin" style={{ animationDuration: '4s' }}></div>
                 
                 {/* Center blip */}
                 <div className="w-4 h-4 rounded-full bg-[#3B82F6] shadow-lg animate-pulse"></div>
                 
                 {/* Random blips */}
                 <div className="absolute top-10 right-12 w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse"></div>
                 <div className="absolute bottom-16 left-10 w-1 h-1 rounded-full bg-[#6366F1] animate-pulse" style={{ animationDelay: '1s' }}></div>
               </div>
            </div>
            
            {/* Crosshairs */}
            <div className="absolute w-full h-[1px] bg-[#3B82F6]/30"></div>
            <div className="absolute h-full w-[1px] bg-[#3B82F6]/30"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
