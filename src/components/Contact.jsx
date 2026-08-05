import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLock, FaPaperPlane } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // EmailJS credentials from .env
    const serviceID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      from_name:    formData.name,
      from_email:   formData.email,
      message:      formData.message,
      to_email:     'shaikhabid2004@gmail.com',
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then(() => {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      })
      .catch((err) => {
        console.error('EmailJS Error:', err);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      });
  };

  return (
    <section id="contact" className="py-20 relative border-t border-[#3B82F6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#3B82F6]">07.</span> CONTACT ME
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="text-6xl text-[#3B82F6] mb-6">
              <FaLock className="animate-pulse" />
            </div>
            <h3 className="text-3xl font-bold font-sans text-white mb-4">Get In Touch</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I'm currently open to full-time roles, freelance projects, and internship opportunities. Whether you have a project idea, a question, or just want to say hello — my inbox is always open.
            </p>
            
            <div className="space-y-4 font-sans text-sm">
              <div className="flex items-center gap-4 text-gray-300">
                <span className="text-[#6366F1]">&gt;</span> LOCATION: <span className="text-white">KOPARGAON, NEAR SHIRDI MH</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <span className="text-[#6366F1]">&gt;</span> EMAIL: <span className="text-white">shaikhabid2004@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <span className="text-[#6366F1]">&gt;</span> PHONE: <span className="text-white">+91 9307325977</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <span className="text-[#6366F1]">&gt;</span> STATUS: <span className="text-[#3B82F6]">ONLINE / ACCEPTING CONNECTIONS</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 relative overflow-hidden"
          >
            {/* Cyber pattern overlay */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDM5LjVMMCAwbDM5LjUgMCIgc3Ryb2tlPSJyZ2JhKDAsIDI1NSwgNjUsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] opacity-50 pointer-events-none"></div>
            
            <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
              
              <div>
                <label className="block text-[#3B82F6] font-sans text-xs mb-2">YOUR NAME</label>
                <input 
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black/50 border border-gray-700 focus:border-[#3B82F6] rounded px-4 py-3 text-white font-sans outline-none transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-[#3B82F6] font-sans text-xs mb-2">EMAIL ADDRESS</label>
                <input 
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-black/50 border border-gray-700 focus:border-[#3B82F6] rounded px-4 py-3 text-white font-sans outline-none transition-colors"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-[#3B82F6] font-sans text-xs mb-2">YOUR MESSAGE</label>
                <textarea 
                  required
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-black/50 border border-gray-700 focus:border-[#3B82F6] rounded px-4 py-3 text-white font-sans outline-none transition-colors resize-none"
                  placeholder="Share your project details, opportunity, or message..."
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 bg-transparent border-2 border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-black transition-all duration-300 font-sans font-bold flex items-center justify-center gap-3 relative overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'idle'    && <><FaPaperPlane /> SEND MESSAGE</>}
                {status === 'sending' && <span className="animate-pulse">⟳ TRANSMITTING...</span>}
                {status === 'success' && <span className="text-green-400">✓ MESSAGE DELIVERED TO INBOX</span>}
                {status === 'error'   && <span className="text-red-400">✗ TRANSMISSION FAILED — TRY AGAIN</span>}
                
                {/* Glitch effect on hover */}
                <div className="absolute inset-0 bg-[#3B82F6] opacity-0 group-hover:opacity-20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
