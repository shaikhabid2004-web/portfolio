import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaAngular, FaPython, FaNodeJs, FaDatabase, FaGitAlt, FaMobileAlt, FaTools } from 'react-icons/fa';

const skills = [
  { name: 'HTML5', icon: <FaHtml5 />, level: 90, color: '#E34F26' },
  { name: 'CSS3 / Bootstrap', icon: <FaCss3Alt />, level: 85, color: '#1572B6' },
  { name: 'JavaScript (ES6+)', icon: <FaJs />, level: 85, color: '#F7DF1E' },
  { name: 'AngularJS', icon: <FaAngular />, level: 80, color: '#DD0031' },
  { name: 'Python', icon: <FaPython />, level: 75, color: '#3776AB' },
  { name: 'Node.js', icon: <FaNodeJs />, level: 70, color: '#339933' },
  { name: 'SQL & Databases', icon: <FaDatabase />, level: 80, color: '#6366F1' },
  { name: 'REST APIs', icon: <FaTools />, level: 85, color: '#14B8A6' },
  { name: 'Git & GitHub', icon: <FaGitAlt />, level: 85, color: '#F05032' },
  { name: 'Responsive Design', icon: <FaMobileAlt />, level: 90, color: '#3B82F6' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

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

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.05 }}
              className="glass-card p-6 flex flex-col items-center justify-center gap-4 group cursor-crosshair relative overflow-hidden"
            >
              {/* Scanline effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3B82F6]/10 to-transparent -translate-y-full group-hover:transition-all duration-300"></div>
              
              <div 
                className="text-4xl transition-transform duration-300 group-hover:scale-110"
                style={{ color: skill.color }}
              >
                {skill.icon}
              </div>
              
              <h3 className="text-sm md:text-base font-sans text-center text-gray-300 group-hover:text-white">
                {skill.name}
              </h3>
              
              {/* Power level indicator */}
              <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden mt-2">
                <div 
                  className="h-full transition-all duration-1000 ease-out"
                  style={{ 
                    width: `${skill.level}%`, 
                    backgroundColor: skill.color,
                    boxShadow: `0 0 5px ${skill.color}`
                  }}
                ></div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
