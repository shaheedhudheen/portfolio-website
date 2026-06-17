import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 py-10 mt-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-gray-500 text-sm">
          &copy; {currentYear} Ahammed Shaheedhudheen P. All rights reserved.
        </div>
        <div className="flex gap-6 text-sm font-medium">
          <a href="https://github.com/shaheedhudheen" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-black transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com/in/Ahammed Shaheedhudheen" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-black transition-colors">
            LinkedIn
          </a>
          <a href="mailto:shaheedhudheenpambalath@gmail.com" className="text-gray-500 hover:text-black transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
