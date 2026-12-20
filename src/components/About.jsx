import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBrain, FaNetworkWired, FaRobot } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="py-20 relative border-t border-[#3B82F6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#3B82F6]">03.</span> ABOUT ME
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#3B82F6]/10 rounded-full blur-3xl group-hover:bg-[#3B82F6]/20 transition-all duration-500"></div>
            
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-black border-2 border-[#3B82F6] flex items-center justify-center shadow-lg">
                <FaBrain className="text-2xl text-[#3B82F6]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-sans text-white">Abid Shaikh</h3>
                <p className="text-[#6366F1] font-sans text-sm">AI/ML Fresher · MCA Final-Year Student</p>
              </div>
            </div>

            <div className="space-y-4 text-gray-300 font-sans leading-relaxed">
              <p>
                As an <strong className="text-white">AI/ML fresher</strong> and MCA final-year student at Sanjivani University, I am passionate about building intelligent, scalable software systems. My journey is driven by curiosity for artificial intelligence, deep learning, and data-driven problem solving that creates real-world impact.
              </p>
              <p>
                I specialize in Python, TensorFlow, PyTorch, and modern full-stack technologies including React and Node.js. Whether it's developing ML models, building web applications, or collaborating on innovative hackathon projects, I bring a strong focus on clean architecture, performance, and continuous learning.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <FaBrain className="text-[#3B82F6]" /> Machine Learning
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <FaNetworkWired className="text-[#6366F1]" /> Neural Networks
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <FaRobot className="text-[#14B8A6]" /> NLP & Vision
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#3B82F6]/50 before:to-transparent"
          >
            {/* Timeline Item 1 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#3B82F6] bg-black text-[#3B82F6] group-[.is-active]:bg-[#3B82F6]/20 group-[.is-active]:shadow-lg shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(0,255,65,0.5)] z-10">
                <FaGraduationCap />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl">
                <div className="flex items-center justify-between space-x-2 mb-1">
                  <div className="font-bold text-white font-sans text-sm md:text-base">MCA Degree</div>
                  <time className="font-sans text-xs font-medium text-[#6366F1]">2025 - 2027</time>
                </div>
                <div className="text-xs text-gray-400 mb-1">Sanjivani University, Kopargaon</div>
                <div className="text-xs text-gray-500">Coursework: Full Stack Dev, Deep Learning, Cloud Computing, Advanced Networks</div>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-600 bg-black text-gray-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors group-hover:border-[#6366F1] group-hover:text-[#6366F1]">
                <FaGraduationCap />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl">
                <div className="flex items-center justify-between space-x-2 mb-1">
                  <div className="font-bold text-white font-sans text-sm md:text-base">BCA Degree</div>
                  <time className="font-sans text-xs font-medium text-gray-500">2022 - 2025</time>
                </div>
                <div className="text-xs text-gray-400 mb-1">K.J. Somaiya College, Kopargaon</div>
                <div className="text-xs text-gray-500">CGPA: 6.80 / 10. Final Year Project: Shirdi Tourism Management System</div>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-600 bg-black text-gray-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors group-hover:border-[#14B8A6] group-hover:text-[#14B8A6]">
                <FaGraduationCap />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl">
                <div className="flex items-center justify-between space-x-2 mb-1">
                  <div className="font-bold text-white font-sans text-sm md:text-base">HSC (12th)</div>
                  <time className="font-sans text-xs font-medium text-gray-500">2022</time>
                </div>
                <div className="text-xs text-gray-400 mb-1">SSGM College</div>
                <div className="text-xs text-gray-500">Percentage: 71.40%</div>
              </div>
            </div>

            {/* Timeline Item 4 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-600 bg-black text-gray-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors group-hover:border-[#3B82F6] group-hover:text-[#3B82F6]">
                <FaGraduationCap />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-4 rounded-xl">
                <div className="flex items-center justify-between space-x-2 mb-1">
                  <div className="font-bold text-white font-sans text-sm md:text-base">SSC (10th)</div>
                  <time className="font-sans text-xs font-medium text-gray-500">2020</time>
                </div>
                <div className="text-xs text-gray-400 mb-1">S.G. Vidyalaya</div>
                <div className="text-xs text-gray-500">Percentage: 57.40%</div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
