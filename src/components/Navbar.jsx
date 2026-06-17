import React from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
  const handleScroll = (e) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href');
    if (targetId === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
        <a href="#" onClick={handleScroll} className="font-bold text-lg tracking-tight">ASP</a>
        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <a href="#about" onClick={handleScroll} className="hover:text-black transition-colors hidden sm:block">About</a>
          <a href="#experience" onClick={handleScroll} className="hover:text-black transition-colors hidden sm:block">Experience</a>
          <a href="#projects" onClick={handleScroll} className="hover:text-black transition-colors hidden sm:block">Projects</a>
          <div className="h-4 w-px bg-gray-200 hidden sm:block"></div>
          <a href="https://github.com/shaheedhudheen" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors" aria-label="GitHub">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com/in/Ahammed Shaheedhudheen" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors" aria-label="LinkedIn">
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a href="mailto:shaheedhudheenpambalath@gmail.com" className="hover:text-black transition-colors" aria-label="Email">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
