import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const boilerplateProjects = [
  {
    title: "Project Name One",
    description: "A comprehensive web application built to solve a specific problem. Features robust user authentication and real-time data processing.",
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    title: "Project Name Two",
    description: "Mobile-first application providing location-based services with complex mapping integrations and responsive design.",
    tags: ["React Native", "PostgreSQL", "Express", "Maps API"],
    githubUrl: "#",
    liveUrl: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-24">
      <h2 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-8">Selected Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {boilerplateProjects.map((project, index) => (
          <div key={index} className="group border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 transition-all flex flex-col h-full bg-white">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              <div className="flex gap-3 text-gray-400">
                <a href={project.githubUrl} className="hover:text-black transition-colors" aria-label="GitHub Repository">
                  <FaGithub className="w-5 h-5" />
                </a>
                <a href={project.liveUrl} className="hover:text-black transition-colors" aria-label="Live Site">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <p className="text-gray-600 mb-6 flex-grow">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
