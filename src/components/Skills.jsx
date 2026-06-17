import React from 'react';

const techSkills = [
  "JavaScript", "Dart", "SQL", "HTML5", "CSS3", "Python", "Java", "C/C++", "React.js", "Next.js", "Flutter", "React Native", "Node.js", "Express.js", "RESTful APIs", "PostgreSQL", "MongoDB", "MySQL", "Git", "GitHub", "Linux", "Scripting & Automation", "Troubleshooting & Incident Management", "Operating Systems", "Networking"
];

const softSkills = [
  "Time management", "Adaptability", "Project coordination", "Quick Learning", "Problem-solving & Critical Thinking", "Patience & Empathy",
  "Effective written and verbal communication"
];

const productivitySkills = [
  "Microsoft Office Suite (Word, Excel, PowerPoint)",
  "Google Workspace",
  "Documentation",
  "Report Generation"
];

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-24">
      <h2 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-8">Skills & Expertise</h2>

      <div className="mb-10">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Technical Stack</h3>
        <div className="flex flex-wrap gap-2">
          {techSkills.map((skill, index) => (
            <span key={index} className="px-4 py-2 bg-gray-100 text-gray-800 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Productivity & Data</h3>
        <div className="flex flex-wrap gap-2">
          {productivitySkills.map((skill, index) => (
            <span key={index} className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Professional Skills</h3>
        <div className="flex flex-wrap gap-2">
          {softSkills.map((skill, index) => (
            <span key={index} className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
