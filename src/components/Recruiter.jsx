import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckSquare } from 'react-icons/fa';

const reasons = [
  { title: "AI/ML & Computer Vision", desc: "Hands-on with Python, PyTorch, CNNs, medical image preprocessing, and model evaluation (recall, precision, ROC AUC) through BoneSense AI and a pneumonia X-ray classification project." },
  { title: "Full-Stack Skills", desc: "Can build end-to-end web applications — React frontends, Flask/Node.js backends, and SQL databases — so ML models can be shipped as usable demos, not just notebooks." },
  { title: "Strong Academic Foundation", desc: "Pursuing MCA at Sanjivani University with coursework in Deep Learning, Cloud Computing, and Full Stack Development, reinforcing practical skills with theory." },
  { title: "Flagship AI Project — BoneSense AI", desc: "Built an end-to-end fracture-screening research prototype: FracAtlas data pipeline (3,941 images), ResNet-18 with CBAM and inter-bone relational attention in PyTorch, Grad-CAM heatmaps, and a Flask dashboard. On 432 held-out X-rays it flagged 45 of 61 fractures (73.77% recall, ROC AUC 0.862). Educational prototype, not clinically validated — results reported honestly, including limitations." },
  { title: "Continuous Learner", desc: "Actively learning through certifications and courses in AWS, Python, and data science, and applying each topic in a project rather than only collecting certificates." },
  { title: "Honest, Clear Communication", desc: "Presents project results with real metrics and limitations, and can explain technical work in simple language to professors, recruiters, and non-technical stakeholders." }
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
