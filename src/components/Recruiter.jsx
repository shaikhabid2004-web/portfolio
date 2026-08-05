import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckSquare } from 'react-icons/fa';

const reasons = [
  { title: "AI-Driven Problem Solving", desc: "Applies machine learning and data-driven thinking to tackle complex challenges, identifying optimal solutions with measurable outcomes." },
  { title: "Full Stack Proficiency", desc: "Skilled in building end-to-end web applications — from responsive React frontends to Node.js/SQL backends — with a focus on clean architecture." },
  { title: "Strong Academic Foundation", desc: "Pursuing MCA at Sanjivani University with coursework in Deep Learning, Cloud Computing, and Full Stack Development, reinforcing practical skills with theory." },
  { title: "Real-World Project Experience", desc: "Delivered production-grade projects including an AI voice assistant and a full-stack tourism platform, demonstrating end-to-end ownership and execution." },
  { title: "Continuous Learner", desc: "Certified in AWS, Python, and Data Science with a consistent drive to stay current with the latest frameworks, tools, and AI advancements." },
  { title: "Collaborative & Communicative", desc: "Experienced in team-based environments and hackathons, with the ability to articulate technical concepts clearly to diverse stakeholders." }
];

const Recruiter = () => {
  return (
    <section className="py-20 relative bg-[#3B82F6]/5 border-y border-[#3B82F6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-widest text-white mb-4">
            WHY HIRE ME
          </h2>
          <p className="text-[#3B82F6] font-sans">&gt; KEY STRENGTHS & VALUE PROPOSITION</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-black/80 border border-gray-700 p-6 rounded hover:border-[#3B82F6]/50 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaCheckSquare className="text-[#3B82F6] text-xl group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold text-white font-sans">{reason.title}</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Recruiter;
