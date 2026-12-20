import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Certifications from './components/Certifications';
import Recruiter from './components/Recruiter';
import Contact from './components/Contact';
import MiniChatBot from './components/MiniChatBot';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Certifications />
        <Recruiter />
        <Contact />
      </main>
      <Footer />
      <MiniChatBot />
    </div>
  );
}

export default App;
