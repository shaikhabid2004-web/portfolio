import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaCheckCircle } from 'react-icons/fa';

const certs = [
  { name: 'Software Engineering Simulation', issuer: 'JPMorgan Chase & Co.', id: 'FORAGE-2026', date: 'Jan 2026' },
  { name: 'AWS Cloud Practitioner Essentials', issuer: 'Amazon Web Services', id: 'AWS-2026', date: 'Jan 2026' },
  { name: 'Introduction to Data Science', issuer: 'Cisco Networking Academy', id: 'CISCO-2026', date: 'Jan 2026' },
  { name: 'Smart India Hackathon 2025', issuer: 'Sanjivani University', id: 'SIH-2025', date: '2025' },
  { name: 'Ohayou Japan 2025', issuer: 'Language Programme', id: 'JP-2025', date: '2025' },
  { name: 'Python for Beginners', issuer: 'Online Certification', id: 'PY-CERT', date: '2025' },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 relative border-t border-[#3B82F6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#3B82F6]">08.</span> CERTIFICATIONS & ACHIEVEMENTS
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="glass-card p-1 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="bg-black/90 h-full w-full p-6 relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <FaAward className="text-4xl text-[#6366F1]" />
                  <div className="flex items-center gap-1 text-[#3B82F6] text-xs font-sans border border-[#3B82F6]/30 px-2 py-1 rounded-full bg-[#3B82F6]/10">
                    <FaCheckCircle /> VERIFIED
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 font-sans">{cert.name}</h3>
                <p className="text-gray-400 mb-4">{cert.issuer}</p>
                
                <div className="border-t border-gray-800 pt-4 mt-auto">
                  <div className="flex justify-between text-xs font-sans text-gray-500">
                    <span>ID: {cert.id}</span>
                    <span>{cert.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
