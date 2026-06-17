import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="flex flex-col items-start pt-10" id="hero">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-semibold tracking-wide uppercase mb-6">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        Open to work
      </div>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-4">
        Hello, I'm <br className="hidden md:block" />
        Ahammed Shaheedhudheen
      </h1>
      <p className="text-xl md:text-2xl text-gray-500 font-medium mb-8 max-w-2xl">
        Software Developer crafting clean, user-focused digital experiences.
      </p>
      <a
        href="mailto:shaheedhudheenpambalath@gmail.com"
        className="group flex items-center gap-2 bg-[#111] text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors focus:ring-4 focus:ring-gray-200"
      >
        Contact Me
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </a>
    </section>
  );
};

export default Hero;
