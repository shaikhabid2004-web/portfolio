import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaProjectDiagram, FaFlask, FaFileAlt, FaCertificate, FaChartLine } from 'react-icons/fa';

const StatCard = ({ title, value, icon, color }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const end = parseInt(value.toString().replace(/[^0-9]/g, ''));
      const duration = 2000;
      let startTimestamp = null;

      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, value]);

  const displayValue = value.toString().includes('+') ? `${count}+` : count;

  return (
    <motion.div
      ref={ref}
      whileHover={{ scale: 1.05 }}
      className="glass-card p-6 border-l-4 flex flex-col justify-between"
      style={{ borderLeftColor: color }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="text-gray-400 font-sans text-sm uppercase tracking-wider">{title}</div>
        <div className="text-2xl" style={{ color }}>{icon}</div>
      </div>
      <div className="text-4xl md:text-5xl font-bold font-sans text-white tracking-tighter shadow-sm">
        {displayValue}
      </div>
      {/* Decorative graph line */}
      <div className="mt-4 h-8 w-full opacity-50 flex items-end gap-1">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: '10%' }}
            animate={{ height: `${Math.random() * 80 + 20}%` }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', delay: i * 0.1 }}
            className="flex-1 rounded-t-sm"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </motion.div>
  );
};

const CyberDashboard = () => {
  return (
    <section id="dashboard" className="py-20 relative border-t border-[#3B82F6]/20 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#3B82F6]">03.</span> PORTFOLIO STATS
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard title="Projects Built" value="4+" icon={<FaProjectDiagram />} color="#3B82F6" />
          <StatCard title="ML Models Trained" value="10+" icon={<FaFlask />} color="#6366F1" />
          <StatCard title="GitHub Repositories" value="25+" icon={<FaFileAlt />} color="#14B8A6" />
          <StatCard title="Certifications" value="6+" icon={<FaCertificate />} color="#3B82F6" />
          <StatCard title="Proficiency Score" value="92" icon={<FaChartLine />} color="#6366F1" />
          
          {/* System Status Panel */}
          <div className="glass-card p-6 border border-[#3B82F6]/30 font-sans text-sm flex flex-col justify-center">
            <div className="flex justify-between mb-2">
              <span className="text-gray-400">AVAILABILITY:</span>
              <span className="text-[#3B82F6] animate-pulse">OPEN TO WORK</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-400">LOCATION:</span>
              <span className="text-[#6366F1]">SHIRDI, MH</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-400">RESPONSE TIME:</span>
              <span className="text-[#3B82F6]">WITHIN 24 HRS</span>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800 flex justify-between items-center">
              <span className="text-gray-500">SYSTEM STATUS</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse"></div>
                <span className="text-[#3B82F6]">ONLINE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CyberDashboard;
