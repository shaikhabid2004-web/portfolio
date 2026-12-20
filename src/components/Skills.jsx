import React from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: 'AI / Machine Learning',
    skills: ['Python', 'PyTorch', 'Machine Learning', 'Deep Learning (CNNs)', 'Computer Vision', 'TensorFlow / Keras', 'OpenCV', 'Model Evaluation'],
  },
  {
    title: 'Backend & Data',
    skills: ['Flask', 'Node.js', 'REST APIs', 'SQL & Databases'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3 / Bootstrap', 'AngularJS', 'Responsive Design'],
  },
  {
    title: 'Tools',
    skills: ['Git & GitHub', 'Jupyter / Colab', 'VS Code'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative border-t border-[#3B82F6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#3B82F6]">02.</span> TECHNICAL SKILLS
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-bold text-[#3B82F6] font-sans mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="text-sm font-sans px-3 py-1.5 bg-[#6366F1]/10 text-gray-200 border border-[#6366F1]/30 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
