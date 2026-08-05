import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-[#3B82F6]/20 bg-black py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <div className="flex items-center gap-2">
          <span className="font-sans font-bold text-lg text-white">
            A.SHAIKH<span className="text-[#3B82F6]">_</span>
          </span>
        </div>

        <div className="text-gray-500 font-sans text-sm text-center">
          &copy; {new Date().getFullYear()} Abid Shaikh. All Rights Reserved.
        </div>

        <div className="flex gap-4">
          <a href="https://github.com/abidshaikh25pca-wq" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded bg-gray-900 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-[#3B82F6] hover:border-[#3B82F6] transition-all duration-300">
            <FaGithub size={20} />
          </a>
          <a href="https://linkedin.com/in/abid-shaikh-7b3729189" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded bg-gray-900 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-[#6366F1] hover:border-[#6366F1] transition-all duration-300">
            <FaLinkedin size={20} />
          </a>
          <a href="#contact" className="w-10 h-10 rounded bg-gray-900 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-[#14B8A6] hover:border-[#14B8A6] transition-all duration-300">
            <FaEnvelope size={20} />
          </a>
          <a href="https://drive.google.com/file/d/1ddUG8xGbtgJoTrpDmNruzWmuYxIAKqeJ/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded bg-gray-900 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-all duration-300" title="View Resume">
            <FaFileDownload size={20} />
          </a>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
