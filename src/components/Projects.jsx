import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder, FaFileAlt, FaTimes, FaExpand } from 'react-icons/fa';

const projects = [
  {
    title: 'BoneSense AI — Fracture Screening Prototype',
    description: 'My MCA final-year project: an educational fracture-screening research prototype for X-rays. ResNet-18 with CBAM and inter-bone relational attention (PyTorch), trained on 3,941 unique FracAtlas images, with a Flask dashboard showing fracture score, body region, Grad-CAM heatmap and approximate ROI. On 432 held-out images it flagged 45 of 61 fractures — 73.77% recall, 46.88% precision, ROC AUC 0.862. Research prototype only; not clinically validated.',
    tech: ['Python', 'PyTorch', 'ResNet-18', 'CBAM Attention', 'Computer Vision', 'Flask'],
    github: 'https://github.com/shaikhabid2004-web/Ai-Fracture-Detection',
    live: 'https://bonesense-fracture-ai.onrender.com/',
    report: null,
    status: 'FLAGSHIP_PROJECT'
  },
  {
    title: 'Pneumonia Detection from Chest X-Ray Images',
    description: 'A deep-learning computer-vision project that classifies chest X-ray scans for pneumonia using a Convolutional Neural Network (TensorFlow/Keras) with Python and OpenCV image preprocessing. Built as a learning project in medical image classification.',
    tech: ['Deep Learning', 'TensorFlow', 'CNN', 'Python', 'OpenCV'],
    github: 'https://github.com/shaikhabid2004-web',
    live: null,
    report: 'https://docs.google.com/document/d/1tNtoCJD2HJU18hnc9YR1nf4Qobmq0y9T/edit?usp=drivesdk&ouid=110421509796872018364&rtpof=true&sd=true',
    status: 'COMPLETED'
  },
  {
    title: 'Shirdi Tourism Management System',
    description: 'A full-stack tourism platform for Shirdi featuring tourist and pilgrim registration, darshan booking, and accommodation management, with a queue system using token and time-slot scheduling to reduce wait times.',
    tech: ['HTML', 'CSS', 'JavaScript', 'AngularJS', 'SQL'],
    github: 'https://github.com/shaikhabid2004-web',
    live: null,
    report: null,
    status: 'COMPLETED'
  },
];

const getEmbedUrl = (url) => {
  if (!url || url === '#') return null;
  // Google Docs: convert /edit to /preview
  if (url.includes('docs.google.com/document')) {
    const idMatch = url.match(/\/document\/d\/([^/]+)/);
    if (idMatch) return `https://docs.google.com/document/d/${idMatch[1]}/preview`;
  }
  // Google Drive file
  if (url.includes('drive.google.com')) {
    return url.replace(/\/view(\?.*)?$/, '/preview').replace(/\/view\?.*$/, '/preview');
  }
  return url;
};

const Projects = () => {
  const [activeModalDoc, setActiveModalDoc] = useState(null);

  return (
    <section id="projects" className="py-20 relative border-t border-[#3B82F6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#3B82F6]">01.</span> PROJECTS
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
                  <span>PROJECT_{idx + 1}</span>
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

                  <div className="flex flex-wrap items-center gap-3 border-t border-gray-800 pt-4 text-gray-400 font-sans text-sm">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                      <FaGithub size={18} /> <span>Source</span>
                    </a>

                    {project.report && (
                      <button
                        type="button"
                        onClick={() => setActiveModalDoc({ title: project.title, url: project.report })}
                        className="flex items-center gap-2 text-[#14B8A6] hover:text-white transition-all duration-300 bg-[#14B8A6]/10 hover:bg-[#14B8A6] px-3 py-1.5 rounded border border-[#14B8A6]/40 hover:border-[#14B8A6] shadow-md hover:shadow-[#14B8A6]/20 cursor-pointer"
                      >
                        <FaFileAlt size={14} /> <span>Report Paper</span>
                      </button>
                    )}

                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#3B82F6] transition-colors ml-auto">
                        <FaExternalLinkAlt size={16} /> <span>Live Demo</span>
                      </a>
                    )}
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

      {/* Embedded Document Viewer Modal */}
      <AnimatePresence>
        {activeModalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setActiveModalDoc(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900 border border-[#3B82F6]/40 rounded-xl w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-black/90 px-6 py-4 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FaFileAlt className="text-[#14B8A6] text-xl" />
                  <div>
                    <h4 className="text-white font-bold text-lg leading-tight">{activeModalDoc.title}</h4>
                    <p className="text-xs text-gray-400 font-sans">Project Report & Documentation Viewer</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {activeModalDoc.url && activeModalDoc.url !== '#' && (
                    <a
                      href={activeModalDoc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#3B82F6] hover:text-white bg-[#3B82F6]/10 hover:bg-[#3B82F6] px-3 py-1.5 rounded border border-[#3B82F6]/40 transition-colors"
                      title="Open in new tab"
                    >
                      <FaExpand size={12} /> Full Window
                    </a>
                  )}
                  <button
                    onClick={() => setActiveModalDoc(null)}
                    className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    <FaTimes size={18} />
                  </button>
                </div>
              </div>

              {/* Modal Body / Iframe Embed */}
              <div className="flex-1 bg-black relative">
                {getEmbedUrl(activeModalDoc.url) ? (
                  <iframe
                    src={getEmbedUrl(activeModalDoc.url)}
                    title={activeModalDoc.title}
                    className="w-full h-full border-0"
                    allow="autoplay"
                  ></iframe>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 text-gray-400 font-sans">
                    <FaFileAlt size={48} className="text-gray-600 mb-4 animate-pulse" />
                    <p className="text-lg font-bold text-white mb-2">Report Paper Not Uploaded Yet</p>
                    <p className="text-sm max-w-md text-gray-400">
                      The document for this project will be attached here soon. Check back later or contact the author.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
