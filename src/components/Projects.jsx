import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';

const projects = [
  {
    title: 'Pneumonia Detection from Chest X-Ray Images',
    description: 'A Deep Learning computer vision system engineered to analyze chest X-ray scans and detect pneumonia with high diagnostic accuracy. Built using Convolutional Neural Networks (CNN), TensorFlow/Keras, Python, and OpenCV for medical image preprocessing.',
    tech: ['Deep Learning', 'TensorFlow', 'CNN', 'Python', 'OpenCV'],
    github: 'https://github.com/abidshaikh25pca-wq',
    live: '#',
    status: 'COMPLETED_SUCCESS'
  },
  {
    title: 'Boansense AI',
    description: 'An AI-powered conversational platform that delivers intelligent, context-aware responses using Google Gemini. Built with React, Node.js, and integrated generative AI APIs to enhance productivity and user experience.',
    tech: ['React', 'AI', 'Node.js'],
    github: 'https://github.com/abidshaikh25pca-wq',
    live: '#',
    status: 'COMPLETED_SUCCESS'
  },
  {
    title: 'Shirdi Tourism Management System',
    description: 'A comprehensive full-stack tourism platform for Shirdi featuring tourist & pilgrim registration, darshan booking, and accommodation management. Includes a smart Queue System with token/time-slot-based scheduling to minimize wait times and improve pilgrim experience.',
    tech: ['HTML', 'CSS', 'JavaScript', 'AngularJS', 'SQL'],
    github: 'https://github.com/abidshaikh25pca-wq',
    live: '#',
    status: 'COMPLETED_SUCCESS'
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative border-t border-[#3B82F6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#3B82F6]">05.</span> PROJECTS
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card relative overflow-hidden group flex flex-col h-full"
            >
              {/* Card Header / Mission Status */}
              <div className="bg-black/60 border-b border-[#3B82F6]/30 p-3 flex justify-between items-center font-sans text-xs">
                <div className="flex items-center gap-2 text-gray-400">
                  <FaFolder className="text-[#3B82F6]" />
                  <span>FILE_REF_{idx + 1}00</span>
                </div>
                <div className="text-[#6366F1]">{project.status}</div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#3B82F6] transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 flex-1 text-sm md:text-base leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs font-sans px-2 py-1 bg-[#6366F1]/10 text-[#6366F1] border border-[#6366F1]/30 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 border-t border-gray-800 pt-4">
                    <a href={project.github} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                      <FaGithub size={20} /> <span className="font-sans text-sm">Source</span>
                    </a>
                    <a href={project.live} className="flex items-center gap-2 text-gray-400 hover:text-[#3B82F6] transition-colors ml-auto">
                      <FaExternalLinkAlt size={18} /> <span className="font-sans text-sm">Deploy</span>
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#3B82F6]/50 rounded-tl-lg"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#3B82F6]/50 rounded-tr-lg"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#3B82F6]/50 rounded-bl-lg"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#3B82F6]/50 rounded-br-lg"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
